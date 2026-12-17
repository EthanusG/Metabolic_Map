// Projection only. Nothing in this module decides biochemical reachability.
function pathEnds(d) {
  const coordinates=d.match(/-?[\d.]+/g).map(Number);
  return [coordinates.slice(0,2),coordinates.slice(-2)];
}

function roadLinks(road,nodes) {
  const outgoing=new Map();
  for (const [index,part] of [road,...(road.extra || [])].entries()) {
    const [entry,exit]=partEnds('',part);
    if (!outgoing.has(entry)) outgoing.set(entry,[]);
    outgoing.get(entry).push({exit,index});
  }
  const links=[];
  for (const station of outgoing.keys()) {
    if (!nodes[station]) continue;
    function follow(at,parts,visited) {
      if (visited.has(at)) return;
      if (nodes[at]) {
        links.push({fromStation:station,toStation:at,parts});
        return;
      }
      const nextVisited=new Set([...visited,at]);
      for (const {exit,index} of outgoing.get(at) || []) follow(exit,[...parts,index],nextVisited);
    }
    for (const {exit,index} of outgoing.get(station)) follow(exit,[index],new Set([station]));
  }
  return links;
}

function partEnds(road,part) {
  const [start,end]=pathEnds(part.d);
  return [part.from || road+'@'+start.join(','),part.to || road+'@'+end.join(',')];
}

function drawnGuides(geography) {
  function nearest([x,y]) {
    let station, distance=32;
    for (const [id,p] of Object.entries(geography.nodes)) {
      const candidate=Math.hypot(p.x-x,p.y-y);
      if (candidate<distance) [station,distance]=[id,candidate];
    }
    return station;
  }
  return (geography.guides || []).flatMap((guide,index)=>{
    const [from,to]=geography.composition ? [guide.from,guide.to] : pathEnds(guide.d).map(nearest);
    return from && to && from!==to?[{from,to,index}]:[];
  });
}

// The same local participant may occur next to many different reactions.
// Address its exact instance, including a non-local compartment suffix.
export function localMarker(network,road,pool) {
  const [chemical,compartment]=pool.split('.');
  return 'local:'+road+':'+(compartment===network[road].location?chemical:pool);
}

export function mapRouteLayout(geography, network) {
  const {nodes,streets,representatives}=geography;
  const poolAt=station=>nodes[station].pool || station;
  const roads=new Map();
  function links(id) {
    const road=representatives?.[id] || id;
    if (!roads.has(road)) roads.set(road,streets[road]?roadLinks(streets[road],nodes):[]);
    const drawn=roads.get(road);
    const terms=network[id].terms, original=network[road].terms;
    // The numbered rounds share the same drawn stations. Assign a
    // chain-specific participant only when the substitution is unambiguous.
    function match(station,direction) {
      const pool=poolAt(station);
      if (direction*terms[pool]>0) return pool;
      if (id===road) return;
      const missing=Object.keys(original).filter(id=>direction*original[id]>0 && !terms[id]);
      const replacements=Object.keys(terms).filter(key=>direction*terms[key]>0 && !original[key] &&
        (!geography.composition || network[id].routing.pairs.some(pair=>pair[direction<0?0:1]===key)));
      if (missing.length===1 && missing[0]===pool && replacements.length===1) return replacements[0];
    }
    return drawn.flatMap(link=>{
      const from=match(link.fromStation,-1), to=match(link.toStation,1);
      // At a coupled junction an input can geometrically reach both exits.
      // The teaching model says which correspondences the Tracker can use.
      const pairs=network[id].routing?.pairs;
      if (geography.composition && pairs?.length && !pairs.some(([a,b])=>a===from && b===to)) return [];
      return from && to?[{...link,from,to,road}]:[];
    });
  }

  return {links};
}

// A shared road can illustrate a forward round without supporting the
// reverse chemistry. Never paint a forward-only arrow as its inverse.
export function stepRoad(geography,network,id,count) {
  const road=geography.representatives?.[id] || id;
  return geography.streets[road] && (count>0 || network[road].direction==='⇌')?road:null;
}

// A named pathway may intentionally cover several branches. The map can
// focus each connected piece while the sidebar retains the full chemistry.
export function pathwayMapSections(geography,network,steps,startPool) {
  const {nodes,streets}=geography;
  const segments=[], adjacent=new Map(), details=[];
  function add(segment) {
    segments.push(segment);
    for (const end of [segment.from,segment.to]) {
      if (!adjacent.has(end)) adjacent.set(end,[]);
      adjacent.get(end).push(segment);
    }
  }
  for (const [id,count] of Object.entries(steps)) {
    if (!count) continue;
    const road=stepRoad(geography,network,id,count);
    if (!road) {
      details.push(id);
      continue;
    }
    const street=streets[road],reverse=count<0;
    for (const [index,part] of [street,...(street.extra || [])].entries()) {
      const [start,end]=partEnds(road,part);
      add({id,road,from:reverse?end:start,to:reverse?start:end,
        lane:(reverse?'reverse:':'forward:')+index,points:pathEnds(part.d)});
    }
  }
  for (const {from,to,index} of drawnGuides(geography)) {
    if (adjacent.has(from) && adjacent.has(to)) add({from,to,guide:index});
  }

  const sections=[], visited=new Set();
  for (const first of segments) {
    if (visited.has(first)) continue;
    const roads={}, guides=[], stations=new Set(), points=[], reactions=new Set();
    const inputs=new Set(), outputs=new Set();
    const queue=[first];
    visited.add(first);
    for (const part of queue) {
      inputs.add(part.from);
      outputs.add(part.to);
      for (const end of [part.from,part.to]) {
        if (nodes[end]) stations.add(end);
        for (const next of adjacent.get(end)) {
          if (visited.has(next)) continue;
          visited.add(next);
          queue.push(next);
        }
      }
      if (part.guide!==undefined) guides.push(part.guide);
      else {
        const lanes=roads[part.road] ??= [];
        if (!lanes.includes(part.lane)) lanes.push(part.lane);
        reactions.add(part.id);
        points.push(...part.points);
      }
    }
    const entry=[...inputs].filter(id=>nodes[id] && !outputs.has(id));
    const exit=[...outputs].filter(id=>nodes[id] && !inputs.has(id));
    const startsHere=[...stations].some(id=>(nodes[id].pool || id)===startPool);
    sections.push({roads,guides,details:[],stations:[...stations],reactions:[...reactions],points,entry,exit,startsHere});
  }
  // Associate an undrawn step with a section at a shared canonical pool.
  // Never fabricate a segment or weld physically separate drawing sections.
  const unanchored={roads:{},guides:[],stations:[],reactions:[],details:[],points:[],entry:[],exit:[],detailOnly:true};
  for (const id of details) {
    const participants=network[id].backbone;
    const section=sections.find(s=>s.stations.some(k=>participants.includes(nodes[k].pool || k))) || unanchored;
    section.reactions.push(id);
    section.details.push(id);
    for (const k of participants) if (nodes[k] && !section.stations.includes(k)) section.stations.push(k);
  }
  if (unanchored.details.length) sections.push(unanchored);
  return sections.sort((a,b)=>Number(!!a.detailOnly)-Number(!!b.detailOnly) || b.reactions.length-a.reactions.length ||
    Number(b.startsHere)-Number(a.startsHere));
}

// Default selection covers the entire pathway. A user can still inspect each
// physical section independently. Include canonical side endpoints when they
// are the requested endpoints or participate in more than one route step.
export function projectRoute(geography,network,steps,from,to,sections=pathwayMapSections(geography,network,steps,from)) {
  const roads={},stations=new Set(),guides=new Set(),points=[],details=[];
  for (const section of sections) {
    for (const [road,lanes] of Object.entries(section.roads)) {
      roads[road]=[...new Set([...(roads[road] || []),...lanes])];
    }
    for (const id of section.stations) stations.add(id);
    for (const id of section.guides) guides.add(id);
    points.push(...section.points);
    details.push(...section.details);
  }
  const occurrences=new Map(), local=new Set();
  const terminals=[...new Set([from,to].filter(Boolean))];
  const layout=geography.composition && mapRouteLayout(geography,network);
  for (const id of Object.keys(steps)) {
    if (layout && !steps[id]) continue;
    // A grouped step already has its own physical endpoints in the trace.
    // Do not also light up the same chain length on a bypass that the
    // selected itinerary never uses. Explicit start and end pools win.
    const links=layout ? layout.links(id) : [];
    if (layout) {
      const road=stepRoad(geography,network,id,steps[id]);
      for (const p of terminals) {
        if (!road || !network[id].terms[p]) continue;
        const end=links.find(link=>link.from===p || link.to===p);
        if (end) {
          const station=end.from===p?end.fromStation:end.toStation;
          // Entry/exit guides used to light only when a second reaction
          // happened to have the canonical station as its endpoint.
          if (station!==p && geography.nodes[p]) {
            const i=geography.guides.findIndex(g=>g.from===p && g.to===station || g.to===p && g.from===station);
            if (i>=0) {
              stations.add(p);
              guides.add(i);
            }
          }
        } else if (network[road].terms[p] && ![geography.streets[road],...geography.streets[road].extra].some(
          part=>[part.from,part.to].some(s=>s && (geography.nodes[s].pool || s)===p))) {
          local.add(localMarker(network,road,p));
        }
      }
    }
    for (const key of network[id].backbone) {
      const represented=links.some(p=>p.from===key && p.fromStation!==key || p.to===key && p.toStation!==key);
      if (represented && key!==from && key!==to) continue;
      occurrences.set(key,(occurrences.get(key) || 0)+1);
    }
  }
  for (const [key,n] of occurrences) {
    if ((n>1 || !layout && (key===from || key===to)) && geography.nodes[key]) stations.add(key);
  }
  return {roads,points,details,stations:[...stations],guides:[...guides],local:[...local],
    reactions:[...new Set(sections.flatMap(s=>s.reactions))]};
}
