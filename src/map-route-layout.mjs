// Directions use station occurrences, since a pool printed as a side
// participant or in another part of the drawing is not a connected lane.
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
    const [from,to]=pathEnds(guide.d).map(nearest);
    return from && to && from!==to?[{from,to,index}]:[];
  });
}

export function mapRouteLayout(geography, network) {
  const {nodes,streets,representatives}=geography;
  const poolAt=station=>nodes[station].pool || station;
  const roads=new Map();
  const guides=new Map(drawnGuides(geography).map(({from,to,index})=>[from+'>'+to,index]));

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
      const replacements=Object.keys(terms).filter(id=>direction*terms[id]>0 && !original[id]);
      if (missing.length===1 && missing[0]===pool && replacements.length===1) return replacements[0];
    }
    return drawn.flatMap(link=>{
      const from=match(link.fromStation,-1), to=match(link.toStation,1);
      return from && to?[{...link,from,to,road}]:[];
    });
  }

  const continuation=(from,to)=>guides.get(from+'>'+to);
  const follows=(before,after)=>!before || before.toStation===after.fromStation ||
    continuation(before.toStation,after.fromStation)!==undefined;
  function display(paths) {
    const roads={}, stations=new Set(), connections=new Set();
    for (const path of paths) {
      for (const [i,step] of path.entries()) {
        const {road,parts,fromStation,toStation,direction}=step;
        const lanes=roads[road] ??= [];
        for (const part of parts) {
          const lane=(direction>0?'forward:':'reverse:')+part;
          if (!lanes.includes(lane)) lanes.push(lane);
        }
        stations.add(fromStation);
        stations.add(toStation);
        if (i) {
          const index=continuation(path[i-1].toStation,fromStation);
          if (index!==undefined) connections.add(index);
        }
      }
    }
    return {roads,stations:[...stations],guides:[...connections]};
  }
  return {links,follows,display};
}

// A named pathway may intentionally cover several branches. The map can
// focus each connected piece while the sidebar retains the full chemistry.
export function pathwayMapSections(geography,network,steps,startPool) {
  const {nodes,streets,representatives}=geography;
  const segments=[], adjacent=new Map();
  function add(segment) {
    segments.push(segment);
    for (const end of [segment.from,segment.to]) {
      if (!adjacent.has(end)) adjacent.set(end,[]);
      adjacent.get(end).push(segment);
    }
  }
  for (const [id,count] of Object.entries(steps)) {
    if (!count) continue;
    const road=representatives?.[id] || id, street=streets[road];
    const reverse=count<0;
    if (!street || (reverse && network[road].direction!=='⇌')) continue;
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
    sections.push({roads,guides,stations:[...stations],reactions:[...reactions],points,entry,exit,startsHere});
  }
  return sections.sort((a,b)=>b.reactions.length-a.reactions.length ||
    Number(b.startsHere)-Number(a.startsHere));
}
