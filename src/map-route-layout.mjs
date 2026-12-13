// Directions use station occurrences, since a pool printed as a side
// participant or in another part of the drawing is not a connected lane.
function pathEnds(d) {
  const coordinates=d.match(/-?[\d.]+/g).map(Number);
  return [coordinates.slice(0,2),coordinates.slice(-2)];
}

function roadLinks(road,nodes) {
  const outgoing=new Map();
  for (const [index,part] of [road,...(road.extra || [])].entries()) {
    const [start,end]=pathEnds(part.d);
    const entry=part.from || '@'+start.join(',');
    const exit=part.to || '@'+end.join(',');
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

export function mapRouteLayout(geography, network) {
  const {nodes,streets,representatives}=geography;
  const poolAt=station=>nodes[station].pool || station;
  const roads=new Map();
  const guides=new Map();
  function nearest([x,y]) {
    let station, distance=32;
    for (const [id,p] of Object.entries(nodes)) {
      const candidate=Math.hypot(p.x-x,p.y-y);
      if (candidate<distance) [station,distance]=[id,candidate];
    }
    return station;
  }
  for (const [index,guide] of (geography.guides || []).entries()) {
    const [from,to]=pathEnds(guide.d).map(nearest);
    if (from && to && from!==to) guides.set(from+'>'+to,index);
  }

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
