// Clip the lower shaft where the strokes overlap. Testing their width also
// catches tangential contacts and shared stretches between sampled vertices.
const cellSize = 100;
const minimumGap = 48;
const dot = (ax,ay,bx,by) => ax*bx+ay*by;
const cross = (ax,ay,bx,by) => ax*by-ay*bx;

export function crossingCuts(lanes, strokeScale, clearance = 9*strokeScale, gap = minimumGap) {
  const cells = new Map();
  const contacts = new Map();
  const cuts = lanes.map(() => []);
  const forks = lanes.map(() => []);
  for (const [index,{points}] of lanes.entries()) {
    let distance = 0;
    for (let i=1;i<points.length;i++) {
      const [x,y]=points[i-1], [endX,endY]=points[i];
      const dx=endX-x, dy=endY-y, length=Math.hypot(dx,dy);
      if (!length) continue;
      const edge={index,x,y,dx,dy,length,distance,ux:dx/length,uy:dy/length};
      const seen=new Set();
      for (let col=Math.floor((Math.min(x,endX)-clearance)/cellSize);
        col<=Math.floor((Math.max(x,endX)+clearance)/cellSize);col++) {
        for (let row=Math.floor((Math.min(y,endY)-clearance)/cellSize);
          row<=Math.floor((Math.max(y,endY)+clearance)/cellSize);row++) {
          const key=col+','+row;
          const nearby=cells.get(key) || [];
          for (const other of nearby) {
            if (other.index===index || seen.has(other)) continue;
            seen.add(other);
            const lane=lanes[index], near=lanes[other.index];
            if (lane.joined && lane.id===near.id) {
              if (lane.reverse!==near.reverse && lane.part!==near.part) {
                const [under,over]=lane.reverse ? [edge,other] : [other,edge];
                forkCrossing(under,over,forks[under.index],clearance);
              }
            } else collectContact(edge,other,lanes,contacts,clearance);
          }
          nearby.push(edge);
          cells.set(key,nearby);
        }
      }
      distance+=length;
    }
  }
  for (const pair of contacts.values()) {
    // Pick a single upper road for the pair, including both reversible lanes.
    const firstUnder=pair.first.id===pair.second.id ? pair.first.reverse
      : pair.firstHint!==pair.secondHint ? pair.firstHint : pair.first.order<pair.second.order;
    for (const {a,b,onA,onB} of pair.ranges) {
      const [edge,range]=firstUnder ? [a,onA] : [b,onB];
      const lane=lanes[edge.index];
      const start=Math.max(lane.startPool ? clearance : 0,edge.distance+range[0]);
      const stop=Math.min(lane.length-lane.arrowClearance,edge.distance+range[1]);
      if (stop>start) cuts[edge.index].push({start,stop});
    }
  }
  return cuts.map((ranges,index)=>{
    const lane=lanes[index];
    const start=lane.startPool ? clearance : 0;
    const stop=lane.length-lane.arrowClearance;
    const widened=mergeRanges(ranges,clearance).filter(range=>range.stop-range.start>=clearance/2)
      .map(range=>{
        const padding=Math.max(0,(gap-(range.stop-range.start))/2);
        return {start:Math.max(start,range.start-padding),stop:Math.min(stop,range.stop+padding)};
      });
    return cutShapes(lane.points,mergeRanges(widened,clearance),clearance)+forks[index].join('');
  });
}

// Opposite lanes of a fork cross just beyond their separate knots.
// Cut only a true intersection. A proximity mask here would erase
// the gradual departure of the two arms from their common tangent.
function forkCrossing(under,over,cuts,clearance) {
  const sine=cross(under.ux,under.uy,over.ux,over.uy);
  if (Math.abs(sine)<1e-6) return;
  const dx=over.x-under.x,dy=over.y-under.y;
  const a=cross(dx,dy,over.ux,over.uy)/sine;
  const b=cross(dx,dy,under.ux,under.uy)/sine;
  // Adjacent samples must own a shared vertex only once (even-odd clip).
  if (a<0 || a>=under.length || b<0 || b>=over.length) return;
  const x=under.x+a*under.ux, y=under.y+a*under.uy;
  const radius=.30*clearance, extent=1.8*radius/Math.abs(sine);
  const ends=[[extent,radius],[extent,-radius],[-extent,-radius],[-extent,radius]];
  cuts.push('M '+ends.map(([t,n])=>
    (x+over.ux*t-over.uy*n).toFixed(2)+' '+(y+over.uy*t+over.ux*n).toFixed(2)).join(' L ')+' Z ');
}

function collectContact(a,b,lanes,contacts,clearance) {
  let first=lanes[a.index], second=lanes[b.index];
  if (first.sharedLane && first.sharedLane===second.sharedLane) return;
  if (first.id===second.id && (first.reverse===second.reverse || first.part===second.part)) return;
  if (first.order>second.order) {
    [first,second]=[second,first];
    [a,b]=[b,a];
  }
  const onA=rangeAlong(a,b,clearance);
  if (!onA) return;
  const onB=rangeAlong(b,a,clearance);
  if (!onB) return;

  // The small fan at a shared metabolite belongs to that node. Preserve it
  // when both strokes are still within the endpoint clearance.
  const alongA=a.distance+(onA[0]+onA[1])/2;
  const alongB=b.distance+(onB[0]+onB[1])/2;
  const endA=nearPool(first,alongA,clearance);
  if (endA && endA===nearPool(second,alongB,clearance)) return;

  const key=first.id===second.id ? first.id : first.id+':'+second.id;
  let pair=contacts.get(key);
  if (!pair) {
    pair={first,second,ranges:[],firstHint:false,secondHint:false};
    contacts.set(key,pair);
  }
  if (first.id!==second.id && !(pair.firstHint && pair.secondHint)) {
    const midpoint=(onA[0]+onA[1])/2;
    const x=a.x+midpoint*a.ux, y=a.y+midpoint*a.uy;
    pair.firstHint ||= first.gaps.some(([gx,gy])=>Math.hypot(gx-x,gy-y)<45);
    pair.secondHint ||= second.gaps.some(([gx,gy])=>Math.hypot(gx-x,gy-y)<45);
  }
  pair.ranges.push({a,b,onA,onB});
}

function nearPool(lane,distance,clearance) {
  const limit=lane.composition ? Math.min(lane.length/2,4.6*clearance) : 2*clearance;
  if (distance<limit) return lane.startPool;
  if (lane.length-distance<limit) return lane.endPool;
}

// A capsule is a strip along the overpass plus a disk at either end.
// Return the distance interval where the underpass enters that capsule.
function rangeAlong(edge,over,radius) {
  const x=edge.x-over.x, y=edge.y-over.y;
  const along=dot(x,y,over.ux,over.uy), across=cross(over.ux,over.uy,x,y);
  const alongStep=dot(edge.ux,edge.uy,over.ux,over.uy);
  const acrossStep=cross(over.ux,over.uy,edge.ux,edge.uy);
  let start=Infinity, stop=-Infinity;
  const include=(lo,hi)=>{
    lo=Math.max(0,lo);
    hi=Math.min(edge.length,hi);
    if (hi>lo) {
      start=Math.min(start,lo);
      stop=Math.max(stop,hi);
    }
  };
  const longitudinal=band(along,alongStep,0,over.length);
  const lateral=band(across,acrossStep,-radius,radius);
  if (longitudinal && lateral) include(Math.max(longitudinal[0],lateral[0]),Math.min(longitudinal[1],lateral[1]));
  for (const step of [0,over.length]) {
    const dx=x-step*over.ux, dy=y-step*over.uy;
    const perpendicular=cross(edge.ux,edge.uy,dx,dy);
    if (Math.abs(perpendicular)>=radius) continue;
    const center=-dot(dx,dy,edge.ux,edge.uy);
    const reach=Math.sqrt(radius*radius-perpendicular*perpendicular);
    include(center-reach,center+reach);
  }
  if (stop>start) return [start,stop];
}

function band(value,step,min,max) {
  if (Math.abs(step)<1e-8) return value>=min && value<=max ? [-Infinity,Infinity] : null;
  const a=(min-value)/step, b=(max-value)/step;
  return [Math.min(a,b),Math.max(a,b)];
}

function mergeRanges(ranges,width) {
  const merged=[];
  for (const range of ranges.sort((a,b)=>a.start-b.start)) {
    const last=merged.at(-1);
    if (last && range.start<=last.stop+width) last.stop=Math.max(last.stop,range.stop);
    else merged.push(range);
  }
  return merged;
}

function cutShapes(points,ranges,width) {
  let i=1, distance=0;
  const ribbonWidth=1.5*width;
  const coordinate=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
  return ranges.map(({start,stop})=>{
    const left=[], right=[];
    function add(x,y,nx,ny) {
      left.push(coordinate(x+nx*ribbonWidth,y+ny*ribbonWidth));
      right.push(coordinate(x-nx*ribbonWidth,y-ny*ribbonWidth));
    }
    for (;i<points.length;i++) {
      const [x,y]=points[i-1], [endX,endY]=points[i];
      const dx=endX-x, dy=endY-y, length=Math.hypot(dx,dy);
      if (!length) continue;
      const next=distance+length;
      if (next>start) {
        const nx=-dy/length, ny=dx/length;
        if (!left.length) {
          const t=Math.max(0,(start-distance)/length);
          add(x+t*dx,y+t*dy,nx,ny);
        }
        const t=Math.min(1,(stop-distance)/length);
        add(x+t*dx,y+t*dy,nx,ny);
        if (next>=stop) break;
      }
      distance=next;
    }
    return 'M '+[...left,...right.reverse()].join(' L ')+' Z';
  }).join(' ');
}
