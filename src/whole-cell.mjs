import {headingX,stationBounds} from './hepatocyte-labels.mjs';

// Fit a selected route to the visible map. The endpoint box alone misses
// the outside of a loop and the name at the extreme left or right.
export function routeFrame(geo,trace,bounds,area,padding,max,gutter,title) {
  function include(box,x1,y1,x2,y2) {
    box[0]=Math.min(box[0],x1);
    box[1]=Math.min(box[1],y1);
    box[2]=Math.max(box[2],x2);
    box[3]=Math.max(box[3],y2);
  }
  function curve(part) {
    const {coords}=geo.measure(part.d);
    for (let i=0;i<coords.length;i+=2) {
      const x=coords[i], y=coords[i+1];
      include(bounds,x-32,y-32,x+32,y+32);
    }
  }
  for (const [key,lanes] of Object.entries(trace.roads)) {
    const street=geo.streets[key], parts=[street,...street.extra];
    for (const lane of lanes) curve(parts[Number(lane.split(':')[1])]);
  }
  for (const i of trace.guides) curve(geo.guides[i]);

  const w=area.right-area.left, h=area.bottom-area.top;
  const [l,t,r,b]=bounds;
  let scale=Math.min(max,(w-2*padding)/(r-l),(h-2*padding)/(b-t));
  if (scale<=0) return {bounds,scale:max};

  // Use the existing space around the path first. Only reduce the scale
  // when a translation alone cannot fit both the names and the controls.
  // Re-evaluate the fixed-size labels if the scale changes.
  let box;
  for (let pass=0;pass<12;pass++) {
    const margin=5/scale;
    box=[l+32-margin,t+32-margin,r-32+margin,b-32+margin];
    for (const id of trace.stations) {
      const name=stationBounds(geo.nodes[id],scale);
      if (name) include(box,...name);
    }
    if (title) {
      const x=headingX(title,scale,geo.extent),y=title.landmark.y;
      const {left,top,right,bottom}=title.bounds;
      include(box,x+left/scale,y+top/scale,x+right/scale,y+bottom/scale);
    }
    const k=Math.min(scale,(w-gutter-10)/(box[2]-box[0]),(h-10)/(box[3]-box[1]));
    if (scale-k<1e-6) break;
    scale=k;
  }
  function shift(start,end,room,rail) {
    const center=(bounds[start]+bounds[end])/2;
    const min=box[end]-(room/2-5-rail)/scale;
    const limit=box[start]+(room/2-5)/scale;
    return Math.max(min,Math.min(limit,center))-center;
  }
  const dx=shift(0,2,w,gutter), dy=shift(1,3,h,0);
  return {bounds:[l+dx,t+dy,r+dx,b+dy],scale};
}

// Bind secondary routes, stations and repeat guides to the same family.
// Shared stations stay at the earliest level of any contributing arm.
export function disclosureGroups({nodes,parts,guides},representatives) {
  const nodeGroups=new Map(Object.keys(nodes).map(id=>[id,new Set()]));
  const groupOf=p=>p.detail?'unsaturated':p.district;
  for (const list of Object.values(parts)) for (const p of list) {
    for (const id of [p.from,p.to]) if (id) nodeGroups.get(id).add(groupOf(p));
  }
  for (const groups of nodeGroups.values()) if (groups.has(undefined)) groups.clear();
  const layers=new Map();
  const open=new Set();
  function include(el,groups) {
    for (const key of groups) {
      if (!key) continue;
      if (!layers.has(key)) layers.set(key,[]);
      layers.get(key).push(el);
    }
    if (groups.size) el.classList.add([...groups].every(k=>k==='unsaturated')?'corridor-detail':'district-detail');
  }
  return {
    groupOf,
    isOpen:key=>open.has(key),
    reset() { layers.clear(); open.clear(); },
    station(el,id) { include(el,nodeGroups.get(id)); },
    road(el,p) { if (groupOf(p)) include(el,new Set([groupOf(p)])); },
    // Crossing masks use the same visibility decision as the SVG families.
    visible(p,tier) {
      return open.has(groupOf(p)) || tier >= (p.detail ? 2 : p.district ? 1 : 0);
    },
    hasExceptions(tier) {
      return tier===0 ? open.size>0 : tier===1 && open.has('unsaturated');
    },
    reveal({reactions,stations,guides:links=[]}) {
      const keys=new Set();
      for (const id of reactions) {
        const road=parts[representatives[id] || id];
        if (road && groupOf(road[0])) keys.add(groupOf(road[0]));
      }
      for (const id of stations) for (const key of nodeGroups.get(id) || []) keys.add(key);
      for (const i of links) if (groupOf(guides[i])) keys.add(groupOf(guides[i]));
      if (open.size===keys.size && [...keys].every(key=>open.has(key))) return false;
      for (const key of open) for (const el of layers.get(key)) el.classList.remove('revealed-family');
      open.clear();
      for (const key of keys) {
        open.add(key);
        for (const el of layers.get(key)) el.classList.add('revealed-family');
      }
      return true;
    },
  };
}
