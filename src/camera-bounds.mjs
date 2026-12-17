// Only the usable map rectangle counts, excluding the sidebar and sheet.
const clamp=(v,low,high)=>Math.max(low,Math.min(high,v));

// Sample the authored outlines once. A bounding rectangle or a convex hull
// leaves large empty wedges at high magnification, especially at bile export.
export function cellOutline(map,nodes) {
  const areas=Array.from(map.querySelectorAll(
    '[data-compartment="cell"],[data-compartment="canaliculus"]'
  ),path=>{
    const length=path.getTotalLength(), count=Math.ceil(length/75);
    return Array.from({length:count},(_,i)=>{
      const {x,y}=path.getPointAtLength(length*i/count);
      return {x,y};
    });
  });
  const ports=Object.values(nodes).filter(p=>!areas.some(area=>contains(area,p)));
  return {areas,ports};
}

function contains(polygon,p) {
  let inside=false, a=polygon.at(-1);
  for (const b of polygon) {
    if ((a.y>p.y)!==(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) inside=!inside;
    a=b;
  }
  return inside;
}

// Leave the center alone if it already looks into either contour. Outside,
// allow some margin, keeping a membrane or a transport endpoint in sight.
// Measure that margin in screen space so a tall window can still pan freely.
function nearCell(p,{areas,ports},width,height) {
  if (areas.some(area=>contains(area,p))) return p;
  let best=Infinity, dx=0, dy=0;
  function consider(x,y) {
    const d=((p.x-x)/width)**2+((p.y-y)/height)**2;
    if (d<best) { best=d; dx=p.x-x; dy=p.y-y; }
  }
  for (const port of ports) consider(port.x,port.y);
  if (best<=.25**2) return p;
  for (const area of areas) {
    let a=area.at(-1);
    for (const b of area) {
      const x=(b.x-a.x)/width,y=(b.y-a.y)/height;
      const t=clamp(((p.x-a.x)/width*x+(p.y-a.y)/height*y)/(x*x+y*y),0,1);
      consider(a.x+t*(b.x-a.x),a.y+t*(b.y-a.y));
      a=b;
    }
  }
  if (best<=.25**2) return p;
  const pull=1-.25/Math.sqrt(best);
  return {x:p.x-dx*pull,y:p.y-dy*pull};
}

export function cellFrame({left,right,top,bottom},[x1,y1,x2,y2],padding,outline) {
  const width=x2-x1,height=y2-y1;
  const cx=(left+right)/2,cy=(top+bottom)/2;
  const spanX=Math.max(1,right-left),spanY=Math.max(1,bottom-top);
  const minimum=Math.min(Math.max(1,spanX-2*padding)/width,Math.max(1,spanY-2*padding)/height,2.7);
  function constrain({x,y,k}) {
    k=clamp(k,minimum,2.7);
    // At Fit the center is fixed. As the map grows, open some space
    // beyond its edges so even the outermost badges can be inspected.
    const inset=Math.max(.22*minimum,.5*minimum-.48*(k-minimum))/k;
    const p=nearCell({
      x:clamp((cx-x)/k,x1+width*inset,x2-width*inset),
      y:clamp((cy-y)/k,y1+height*inset,y2-height*inset),
    },outline,spanX/k,spanY/k);
    return {x:cx-p.x*k,y:cy-p.y*k,k};
  }
  return {minimum,constrain};
}
