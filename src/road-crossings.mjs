// Find intersections on the displayed lane curves. A spatial grid limits the
// comparisons to nearby pieces, including the two directions of a split road.
const cellSize = 100;
const cross = (ax,ay,bx,by) => ax*by-ay*bx;

export function crossingCuts(lanes, strokeScale) {
  const cells = new Map();
  const cuts = lanes.map(() => []);
  for (const [index,{points}] of lanes.entries()) {
    let distance = 0;
    for (let i=1;i<points.length;i++) {
      const [x,y]=points[i-1], [endX,endY]=points[i];
      const dx=endX-x, dy=endY-y, length=Math.hypot(dx,dy);
      if (!length) continue;
      const edge={index,x,y,dx,dy,length,distance};
      const seen=new Set();
      for (let col=Math.floor(Math.min(x,endX)/cellSize);col<=Math.floor(Math.max(x,endX)/cellSize);col++) {
        for (let row=Math.floor(Math.min(y,endY)/cellSize);row<=Math.floor(Math.max(y,endY)/cellSize);row++) {
          const key=col+','+row;
          const nearby=cells.get(key) || [];
          for (const other of nearby) {
            if (other.index===index || seen.has(other)) continue;
            seen.add(other);
            cutAtIntersection(edge,other,lanes,cuts,strokeScale);
          }
          nearby.push(edge);
          cells.set(key,nearby);
        }
      }
      distance+=length;
    }
  }
  return cuts.map((ranges,index)=>cutShapes(lanes[index].points,ranges));
}

function cutAtIntersection(a,b,lanes,cuts,scale) {
  const first=lanes[a.index], second=lanes[b.index];
  if (first.id===second.id && first.reverse===second.reverse) return;
  const determinant=cross(a.dx,a.dy,b.dx,b.dy);
  const sine=Math.abs(determinant)/(a.length*b.length);
  if (sine<.12) return;
  const ox=b.x-a.x, oy=b.y-a.y;
  const t=cross(ox,oy,b.dx,b.dy)/determinant;
  const u=cross(ox,oy,a.dx,a.dy)/determinant;
  if (t<0 || t>1 || u<0 || u>1) return;

  const x=a.x+t*a.dx, y=a.y+t*a.dy;
  const aHint=first.gaps.some(([gx,gy])=>Math.hypot(gx-x,gy-y)<45);
  const bHint=second.gaps.some(([gx,gy])=>Math.hypot(gx-x,gy-y)<45);
  // Keep authored precedence where it still corresponds to a crossing.
  // For a split reversible reaction, give the forward direction precedence.
  const aUnder=first.id===second.id ? first.reverse
    : aHint!==bHint ? aHint : first.order<second.order;
  const [under,fraction]=aUnder ? [a,t] : [b,u];
  const [over,overFraction]=aUnder ? [b,u] : [a,t];
  const lane=lanes[under.index];
  const at=under.distance+under.length*fraction;
  const overAt=over.distance+over.length*overFraction;
  // Ignore touches where two lanes meet at the very end of a branch.
  if (Math.min(at,lane.length-at,overAt,lanes[over.index].length-overAt)<3) return;
  const clearance=5.5*scale;
  const half=Math.min(26*scale,clearance/sine);
  const end=lane.length-lane.arrowClearance;
  const start=Math.max(0,at-half), stop=Math.min(end,at+half);
  if (at>stop || stop-start<clearance) return;
  cuts[under.index].push({start,stop,width:clearance});
}

function cutShapes(points,ranges) {
  const merged=[];
  for (const range of ranges.sort((a,b)=>a.start-b.start)) {
    const last=merged.at(-1);
    if (last && range.start<=last.stop+1.8*range.width) last.stop=Math.max(last.stop,range.stop);
    else merged.push(range);
  }
  if (!merged.length) return '';
  let i=1, distance=0;
  function at(target) {
    for (;i<points.length;i++) {
      const [x,y]=points[i-1], [endX,endY]=points[i];
      const dx=endX-x, dy=endY-y, length=Math.hypot(dx,dy);
      if (!length) continue;
      if (distance+length>=target || i===points.length-1) {
        const t=(target-distance)/length;
        return [x+t*dx,y+t*dy,-dy/length,dx/length];
      }
      distance+=length;
    }
  }
  const corner=([x,y,nx,ny],width)=>[x+width*nx,y+width*ny].map(v=>v.toFixed(2)).join(' ');
  return merged.map(({start,stop,width})=>{
    const from=at(start), to=at(stop);
    return 'M '+corner(from,width)+' L '+corner(to,width)+' L '+corner(to,-width)+' L '+corner(from,-width)+' Z';
  }).join(' ');
}
