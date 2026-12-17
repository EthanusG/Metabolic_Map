// Geometry of the whole-cell plate. Its input vocabulary is M, L and C.
// Length samples locate a parameter. The point and its tangent always
// come from the Bézier itself, including at the two sides of a junction.
const length = (a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const move = (p,v,t)=>[p[0]+v[0]*t,p[1]+v[1]*t];
const mix = (p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
export const coordinates = p=>p.map(v=>Number(v.toFixed(6))).join(' ');

function value([a,b,c,d],t) {
  if (!d) return mix(a,b,t);
  const u=1-t;
  return [0,1].map(i=>u*u*u*a[i]+3*t*u*u*b[i]+3*t*t*u*c[i]+t*t*t*d[i]);
}

// The derivative of a parallel curve is a positive scalar multiple of
// the original derivative while the offset is inside the radius of curvature.
function evaluate(span,t,offset=0) {
  const [a,b,c,d]=span;
  const u=1-t;
  const derivative=[0,1].map(i=>!d ? b[i]-a[i] :
    3*(u*u*(b[i]-a[i])+2*u*t*(c[i]-b[i])+t*t*(d[i]-c[i])));
  const [dx,dy]=derivative, speed=Math.hypot(dx,dy);
  if (!(speed>0)) throw new Error('Undefined tangent on plate path');
  const ux=dx/speed, uy=dy/speed;
  let p=value(span,t), factor=1;
  if (offset) {
    p=move(p,[-uy,ux],offset);
    if (d) {
      const [ax,ay]=[0,1].map(i=>6*(u*(c[i]-2*b[i]+a[i])+t*(d[i]-2*c[i]+b[i])));
      factor-=offset*(dx*ay-dy*ax)/(speed**3);
      if (!(factor>0)) throw new Error('Lane offset reverses the direction of a curve');
    }
  }
  return {p,ux,uy,v:[dx*factor,dy*factor]};
}

function measure(d) {
  const tokens=d.split(/\s+/);
  let cursor=1, size=0;
  const read=()=>[Number(tokens[cursor++]),Number(tokens[cursor++])];
  const coords=read(), spans=[];
  while (cursor<tokens.length) {
    const command=tokens[cursor++];
    const a=coords.slice(-2);
    if (command!=='C' && command!=='L') throw new Error('Unexpected plate command '+command);
    const span=command==='C'?[a,read(),read(),read()]:[a,read()];
    const steps=span.length===2?1:Math.max(12,Math.ceil(
      (length(a,span[1])+length(span[1],span[2])+length(span[2],span[3]))/7));
    const distances=[size], start=size;
    let last=a;
    for (let n=1;n<=steps;n++) {
      const next=value(span,n/steps);
      size+=length(next,last);
      coords.push(...next);
      distances.push(size);
      last=next;
    }
    function parameter(s) {
      if (s<=start) return 0;
      if (s>=distances[steps]) return 1;
      let lo=0, hi=steps;
      while (hi-lo>1) {
        const mid=(hi+lo)>>1;
        if (distances[mid]<s) lo=mid;
        else hi=mid;
      }
      return (lo+(s-distances[lo])/(distances[hi]-distances[lo]))/steps;
    }
    spans.push({span,start,end:size,parameter});
  }

  function frameAtLength(distance) {
    const {span,parameter}=spans.find(s=>distance<=s.end) || spans.at(-1);
    const {p:[x,y],ux,uy}=evaluate(span,parameter(distance));
    return {x,y,ux,uy,point:(along=0,away=0)=>[x+along*ux-away*uy,y+along*uy+away*ux]};
  }

  function stroke(start,trimEnd,offset,reverse,points,knots=[]) {
    const stop=size-trimEnd, pieces=[];
    // Exact subcurves on the centerline. Only offsets need subdivision.
    // Preserve the analytic tangent on both sides of every new boundary.
    function append(span,a,b,first,last) {
      if (span.length===2) {
        pieces.push([first.p,last.p]);
        return;
      }
      const h=(b-a)/3;
      const curve=[first.p,move(first.p,first.v,h),move(last.p,last.v,-h),last.p];
      if (offset && b-a>.001) {
        const t=(a+b)/2, mid=evaluate(span,t,offset);
        if (length(value(curve,.5),mid.p)>.025 || first.ux*last.ux+first.uy*last.uy<.94) {
          append(span,a,t,first,mid);
          append(span,t,b,mid,last);
          return;
        }
      }
      pieces.push(curve);
    }
    for (const {span,start:left,end:right,parameter} of spans) {
      const lo=Math.max(left,start), hi=Math.min(right,stop);
      if (hi<=lo) continue;
      let previous=lo, a=parameter(lo), first=evaluate(span,a,offset);
      for (const s of [...knots,hi]) {
        if (s<previous+.0001 || s>hi || (s<hi && hi-s<.0001)) continue;
        previous=s;
        const b=parameter(s);
        if (b<=a) continue;
        const last=evaluate(span,b,offset);
        append(span,a,b,first,last);
        a=b;
        first=last;
      }
    }
    if (!pieces.length) throw new Error('No visible path between station trims');
    if (reverse) {
      pieces.reverse();
      for (const piece of pieces) piece.reverse();
    }
    let result='M '+coordinates(pieces[0][0]);
    points?.push(pieces[0][0]);
    for (const piece of pieces) {
      result+=(piece.length===2?' L ':' C ')+piece.slice(1).map(coordinates).join(' ');
      if (points) {
        // The crossing index uses a polyline only for its spatial queries.
        const count=Math.ceil(length(piece[0],piece.at(-1))/(piece.length===2?60:9));
        for (let j=1;j<count;j++) points.push(value(piece,j/count));
        points.push(piece.at(-1));
      }
    }
    return result;
  }
  return {coords,frameAtLength,getPointAtLength:frameAtLength,getTotalLength:()=>size,stroke};
}

export function curveCache() {
  const curves=new Map();
  return d=>{
    if (!curves.has(d)) curves.set(d,measure(d));
    return curves.get(d);
  };
}

// A transport dash has a fixed pitch in screen space. Early disclosure
// can put a site in a space between dashes. Extend only the nearer dash
// through that site, leaving the phase of all later dashes unchanged.
export function transportPattern(total,sites,scale,extra) {
  const pitch=16*scale, half=(10*scale-extra)/2, center=5*scale;
  const changes=new Map();
  for (const distance of sites) {
    const i=Math.round((distance-center)/pitch);
    const d=distance-i*pitch-center;
    if (Math.abs(d)<=half) continue;
    const limits=changes.get(i) || [-half,half];
    limits[0]=Math.min(limits[0],d-.5);
    limits[1]=Math.max(limits[1],d+.5);
    changes.set(i,limits);
  }
  if (!changes.size) return;
  const first=Math.max(0,center+(changes.get(0)?.[0] ?? -half));
  const lengths=[];
  let last=first;
  for (let i=0;i*pitch<total+pitch;i++) {
    const [l,r]=changes.get(i) || [-half,half];
    const x=center+i*pitch, start=Math.max(last,x+l);
    if (i) lengths.push(start-last);
    lengths.push(x+r-start);
    last=x+r;
  }
  lengths.push(pitch);
  return {array:lengths.map(v=>+v.toFixed(3)).join(' '),offset:-first};
}

// Split instead of clipping the end off a chord. Both pieces keep the
// original tangent, including when the arrowhead sits partway up a stem.
function split([a,b,c,d],t) {
  const ab=mix(a,b,t), bc=mix(b,c,t), cd=mix(c,d,t);
  const p=mix(ab,bc,t), q=mix(bc,cd,t), r=mix(p,q,t);
  return [[a,ab,p,r],[r,q,cd,d]];
}

// The opposite shaft crosses the outer stem only a few pixels away
// from its true join. Leave an opening centered on that shaft's tangent
// in the label's local frame. It may never reach the other attachment.
export function sidePassage({ux,uy},shift) {
  const h=Math.min(5.2,.42*Math.abs(shift));
  const point=(x,y)=>coordinates([x*ux-y*uy,x*uy+y*ux]);
  const side=y=>'M '+[point(-96,y),point(96,y),point(96,Math.sign(y)*96),
    point(-96,Math.sign(y)*96)].join(' L ')+' Z';
  return side(-h)+' '+side(h);
}

// Work outward from the shaft. sign(along) follows the forward equation,
// even for its reverse partner. Reading the final cubic backwards is what
// converts a departure in one direction into an arrival in the other.
export function sideArrow({ux,uy},along,normal,shift,bounds,incoming) {
  const point=(x,y)=>[x*ux-y*uy,x*uy+y*ux];
  const h=4/3*Math.tan(Math.PI/8);
  const curve=[point(0,shift),point(h*along,shift),
    point(along,normal-(normal-shift)*h),point(along,normal)];
  let lo=0,hi=1;
  for (let i=0;i<13;i++) {
    const mid=(lo+hi)/2,[x,y]=value(curve,mid);
    if (x>=bounds.x-3 && x<=bounds.x+bounds.width+3 &&
        y>=bounds.y-3 && y<=bounds.y+bounds.height+3) hi=mid;
    else lo=mid;
  }
  const [visible]=split(curve,lo);
  // Keep the inward marker on the label side of the intervening lane.
  // Use the speed at that end so the marker does not drift as the
  // distance between the label and the far lane changes with zoom.
  const entry=shift ? Math.min(.32,10/(3*length(visible[2],visible[3]))) : .41;
  const spans=incoming ? split(visible.reverse(),entry) : [visible];
  return 'M '+coordinates(spans[0][0])+spans.map(s=>' C '+s.slice(1).map(coordinates).join(' ')).join('');
}
