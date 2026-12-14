import { trackerMappings } from './tracker-mappings.mjs';

const ns='http://www.w3.org/2000/svg';
const invert={formed:'broken',broken:'formed',order:'order'};

export function atomMapping(frame) {
  if (frame?.allowAtomMapping===false) return undefined;
  const entry=trackerMappings[frame?.id];
  if (entry?.terms && (!frame.chemicals || Object.entries(entry.terms).some(([id,n])=>frame.chemicals[id]!==n) ||
      Object.entries(frame.chemicals).some(([id,n])=>n && entry.terms[id]!==n))) return undefined;
  if (!entry || frame.count>0) return entry;
  const reverse=side=>Object.fromEntries(Object.entries(side).map(([id,part])=>[id,{
    ...part,changes:Object.fromEntries(Object.entries(part.changes).map(([bond,kind])=>[bond,invert[kind]])),
  }]));
  return {...entry,before:reverse(entry.after),after:reverse(entry.before)};
}

export function markBonds(svg,changes) {
  for (const mark of svg.querySelectorAll('.tracker-bond-mark')) mark.remove();
  for (const [bond,kind] of Object.entries(changes || {})) {
    const paths=svg.querySelectorAll('path.bond-'+bond);
    for (const path of paths) {
      const mark=path.cloneNode();
      mark.classList.add('tracker-bond-mark');
      mark.dataset.change=kind;
      path.before(mark);
    }
  }
}

const svgElement=name=>document.createElementNS(ns,name);
const atomIndices=path=>[...path.classList]
  .filter(name=>name.startsWith('atom-')).map(name=>Number(name.slice(5)));
const mean=points=>new DOMPoint(points.reduce((sum,point)=>sum+point.x,0)/points.length,
  points.reduce((sum,point)=>sum+point.y,0)/points.length);
const inside=(value,min,max)=>Math.max(min,Math.min(max,value));

export function prepareDepiction(svg) {
  const drawing=svgElement('g');
  drawing.setAttribute('class','tracker-depiction');
  drawing.append(...svg.children);
  svg.append(drawing);
}

function localAtoms(drawing) {
  return new Map([...drawing.querySelectorAll('ellipse[class^="atom-"]')].map(anchor=>[
    atomIndices(anchor)[0],new DOMPoint(anchor.cx.baseVal.value,anchor.cy.baseVal.value),
  ]));
}

function drawings(slide,side) {
  return [...slide.children].flatMap((item,slot)=>{
    const svg=item.querySelector('svg'), drawing=svg?.querySelector('.tracker-depiction');
    const screen=drawing?.getScreenCTM();
    if (!screen) return [];
    const part=side[item.dataset.part];
    const local=localAtoms(drawing), identities=part?.atoms || [];
    const atoms=new Map([...local].map(([index,point])=>[index,point.matrixTransform(screen)]));
    const mapped=new Map(identities.flatMap((id,index)=>id && atoms.has(index)?[[id,atoms.get(index)]]:[]));
    return [{slot,svg,drawing,local,identities,atoms,mapped,changes:part?.changes}];
  });
}

function alignment(pairs) {
  const local=mean(pairs.map(([a])=>a)), target=mean(pairs.map(([,b])=>b));
  let dot=0, cross=0, spread=0;
  for (const [a,b] of pairs) {
    const x=a.x-local.x, y=a.y-local.y, u=b.x-target.x, v=b.y-target.y;
    dot+=x*u+y*v;
    cross+=x*v-y*u;
    spread+=x*x+y*y;
  }
  return {angle:Math.atan2(cross,dot),scale:spread?Math.hypot(dot,cross)/spread:1,local,target};
}

function rotatedBounds(drawing,matrix) {
  const corners=[...drawing.querySelectorAll('path:not(.tracker-bond-mark)')].flatMap(path=>{
    const {x,y,width,height}=path.getBBox();
    return [new DOMPoint(x,y),new DOMPoint(x+width,y),
      new DOMPoint(x,y+height),new DOMPoint(x+width,y+height)].map(point=>point.matrixTransform(matrix));
  });
  const xs=corners.map(point=>point.x), ys=corners.map(point=>point.y);
  return {left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys)};
}

function correspondingPoints(source, target, transform) {
  return [...source].flatMap(([index,point])=>target.has(index)?[[point,transform(target.get(index))]]:[]);
}

export function alignMolecules(outgoing,incoming,from,to,carried) {
  const previous=drawings(outgoing,from), next=drawings(incoming,to);
  const oneToOne=previous.length===1 && next.length===1;
  const byDestination=new Map(carried.map(([origin,destination])=>[destination,origin]));
  return [...incoming.children].map((item,slot)=>{
    if (item.classList.contains('tracker-molecule-expanded')) return null;
    const picture=next.find(drawing=>drawing.slot===slot);
    if (!picture) return null;
    const {svg,drawing,local,identities}=picture;
    const inverse=svg.getScreenCTM().inverse();
    const toLocal=point=>point.matrixTransform(inverse);
    const sameStructure=previous.find(({slot})=>slot===byDestination.get(picture.slot));
    // A retained molecule keeps its orientation. A product takes its pose
    // from the reactant with which it shares the most mapped atoms.
    const candidates=sameStructure?[correspondingPoints(local,sameStructure.atoms,toLocal)]:
      previous.map(({mapped})=>identities.flatMap((id,index)=>
        id && mapped.has(id) && local.has(index)?[[local.get(index),toLocal(mapped.get(id))]]:[]));
    const pairs=candidates.sort((a,b)=>b.length-a.length)[0];
    if (!pairs || pairs.length<2) return null;
    const {angle,scale:alignedScale,local:anchor,target}=alignment(pairs);
    const degrees=angle*180/Math.PI, rotation=new DOMMatrix().rotate(degrees);
    const box=rotatedBounds(drawing,rotation);
    const {width,height}=svg.viewBox.baseVal, padding=7;
    const fittingScale=Math.min(1,(width-2*padding)/(box.right-box.left),(height-2*padding)/(box.bottom-box.top));
    const pivot=anchor.matrixTransform(rotation);
    let scale=fittingScale;
    if (oneToOne) {
      // Keep the shared backbone in place when a new group changes the
      // outline. A modest scale adjustment leaves room without a pan.
      const left=(target.x-padding)/(pivot.x-box.left);
      const right=(width-padding-target.x)/(box.right-pivot.x);
      const top=(target.y-padding)/(pivot.y-box.top);
      const bottom=(height-padding-target.y)/(box.bottom-pivot.y);
      scale=Math.min(fittingScale,Math.max(.8,Math.min(alignedScale,left,right,top,bottom)));
    }
    const centeredX=(width-(box.left+box.right)*scale)/2;
    const centeredY=(height-(box.top+box.bottom)*scale)/2;
    const x=inside(oneToOne?target.x-pivot.x*scale:centeredX,
      padding-box.left*scale,width-padding-box.right*scale);
    const y=inside(oneToOne?target.y-pivot.y*scale:centeredY,
      padding-box.top*scale,height-padding-box.bottom*scale);
    return {x,y,scale,degrees};
  });
}

export function poseMolecules(slide,poses) {
  for (const [index,item] of [...slide.children].entries()) {
    const pose=poses?.[index], drawing=item.querySelector('.tracker-depiction');
    if (!pose || !drawing) continue;
    const {x,y,scale,degrees}=pose;
    drawing.setAttribute('transform','translate('+x+' '+y+') rotate('+degrees+') scale('+scale+')');
    const anchors=localAtoms(drawing);
    // Rotate the diagram in its plane while keeping element symbols upright.
    for (const glyph of drawing.querySelectorAll('path:not([class*="bond-"])')) {
      const point=anchors.get(atomIndices(glyph)[0]);
      if (point) glyph.setAttribute('transform','rotate('+(-degrees)+' '+point.x+' '+point.y+')');
    }
  }
}

function graphicDestinations(paths,atoms,identities,opposite) {
  const neighbors=new Map([...atoms.keys()].map(i=>[i,new Set()]));
  for (const path of paths) {
    const [a,b]=atomIndices(path);
    if (neighbors.has(a) && neighbors.has(b)) {
      neighbors.get(a).add(b);
      neighbors.get(b).add(a);
    }
  }
  const mapped=new Map([...atoms.keys()].flatMap(i=>{
    const point=opposite.get(identities[i]);
    return point?[[i,point]]:[];
  }));
  // Move an unmatched glyph with its attached group as that endpoint fades.
  // These graphic offsets are never used as atom correspondences.
  const targets=new Map(mapped);
  const nearest=index=>{
    const queue=[index], visited=new Set(queue);
    for (const i of queue) {
      if (mapped.has(i)) return i;
      for (const neighbor of neighbors.get(i)) {
        if (visited.has(neighbor)) continue;
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  };
  for (const [i,point] of atoms) {
    if (mapped.has(i)) continue;
    const anchor=nearest(i);
    if (anchor===undefined) continue;
    const before=atoms.get(anchor), after=mapped.get(anchor);
    targets.set(i,new DOMPoint(point.x+after.x-before.x,point.y+after.y-before.y));
  }
  return targets;
}

function paintColors(context,color,mark) {
  if (!color || color==='none') return null;
  context.fillStyle=color;
  // RDKit's sRGB ink follows the endpoint SVG's dark appearance. The
  // endpoint's two filters on bond marks cancel and keep the accent color.
  const hex=context.fillStyle;
  const dark=mark || !/^#[\da-f]{6}$/i.test(hex)?color:
    'rgb('+hex.slice(1).match(/../g).map(hex=>
      Math.round((255-parseInt(hex,16))*.91)).join(',')+')';
  return {light:color,dark};
}

function readPath(context,path,origin,matrix) {
  const data=path.getAttribute('d').trim();
  const mark=path.classList.contains('tracker-bond-mark');
  const {style}=path;
  return {
    data, mark, shape:new Path2D(data),
    matrix:path.hasAttribute('transform')?origin.multiply(path.getScreenCTM()):matrix,
    stroke:paintColors(context,mark?getComputedStyle(path).stroke:style.stroke || path.getAttribute('stroke'),mark),
    fill:paintColors(context,mark?'none':style.fill || path.getAttribute('fill'),false),
    fillRule:style.fillRule || 'nonzero',
    width:mark?6:parseFloat(style.strokeWidth) || 0,
    lineCap:style.strokeLinecap || 'butt',
    lineJoin:style.strokeLinejoin || 'miter',
    miterLimit:Number(style.strokeMiterlimit) || 4,
  };
}

function motionPaths(context,artwork,opposite,origin) {
  return artwork.flatMap(({drawing,atoms,identities,changes})=>{
    const paths=[...drawing.querySelectorAll('path')];
    const targets=graphicDestinations(paths,atoms,identities,opposite);
    const matrix=origin.multiply(drawing.getScreenCTM());
    return paths.map(path=>{
      const indices=atomIndices(path);
      const anchors=indices.flatMap(index=>{
        const start=atoms.get(index), end=targets.get(index);
        return start?[{start:start.matrixTransform(origin),end:end?.matrixTransform(origin)}]:[];
      });
      const first=anchors.find(anchor=>anchor.end);
      const second=anchors.find(anchor=>anchor!==first);
      const bond=indices.length===2 && indices.every(i=>opposite.has(identities[i])) &&
          !path.classList.contains('tracker-bond-mark')
        ? indices.map(index=>identities[index]).sort((a,b)=>a-b).join(':') : undefined;
      const bondIndex=[...path.classList].find(name=>name.startsWith('bond-'))?.slice(5);
      const change=changes?.[bondIndex];
      return {graphic:readPath(context,path,origin,matrix),first,second,bond,
        attachmentChange:change==='formed' || change==='broken'};
    });
  });
}

function renderPath(context,graphic,geometry,theme,opacity,width=graphic.width) {
  context.globalAlpha=opacity;
  if (graphic.fill && geometry) {
    context.fillStyle=graphic.fill[theme];
    context.fill(geometry,graphic.fillRule);
  }
  if (graphic.stroke && width) {
    context.strokeStyle=graphic.stroke[theme];
    context.lineWidth=width;
    context.lineCap=graphic.lineCap;
    context.lineJoin=graphic.lineJoin;
    context.miterLimit=graphic.miterLimit;
    if (geometry) context.stroke(geometry);
    else context.stroke();
  }
}

function setPose(context,scaleX,scaleY,path,a=1,b=0,x=0,y=0) {
  context.setTransform(scaleX*a,scaleY*b,-scaleX*b,scaleY*a,scaleX*x,scaleY*y);
  if (path) context.transform(path.a,path.b,path.c,path.d,path.e,path.f);
}

function movingPath(context,scaleX,scaleY,{graphic,first,second},theme,t,opacity) {
  if (opacity<=0) return;
  let a=1, b=0, x=0, y=0;
  if (first) {
    const {start,end}=first;
    const pivotX=start.x+(end.x-start.x)*t, pivotY=start.y+(end.y-start.y)*t;
    if (second?.end) {
      const dx=second.start.x-start.x, dy=second.start.y-start.y;
      const length2=dx*dx+dy*dy;
      if (length2>.0001) {
        const u=second.start.x+(second.end.x-second.start.x)*t-pivotX;
        const v=second.start.y+(second.end.y-second.start.y)*t-pivotY;
        a=(dx*u+dy*v)/length2;
        b=(dx*v-dy*u)/length2;
      }
    }
    x=pivotX-a*start.x+b*start.y;
    y=pivotY-b*start.x-a*start.y;
  }
  setPose(context,scaleX,scaleY,graphic.matrix,a,b,x,y);
  renderPath(context,graphic,graphic.shape,theme,graphic.mark?opacity*.72:opacity);
}

function lineCoordinates({graphic:{data,matrix}}) {
  if (!/^M[\d.,\s-]+L[\d.,\s-]+$/.test(data)) return null;
  const [x1,y1,x2,y2]=data.match(/-?[\d.]+/g).map(Number);
  return [new DOMPoint(x1,y1).matrixTransform(matrix),new DOMPoint(x2,y2).matrixTransform(matrix)];
}

function sharedStrokes(oldPaths,newPaths,from,to) {
  const retained=side=>new Set(Object.values(side).flatMap(part=>part.bonds.map(edge=>edge.join(':'))));
  const before=retained(from), after=retained(to);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const used=new Set(), shared=new Map();
  const byBond=new Map();
  for (const path of newPaths) if (path.bond) {
    if (!byBond.has(path.bond)) byBond.set(path.bond,[]);
    byBond.get(path.bond).push(path);
  }
  for (const path of oldPaths) {
    if (!before.has(path.bond) || !after.has(path.bond)) continue;
    const start=lineCoordinates(path);
    if (!start) continue;
    const candidates=(byBond.get(path.bond) || []).filter(other=>!used.has(other) &&
      other.graphic.stroke?.light===path.graphic.stroke?.light).flatMap(other=>{
      const end=lineCoordinates(other);
      if (!end) return [];
      const forward=distance(start[0],end[0])+distance(start[1],end[1]);
      const backward=distance(start[0],end[1])+distance(start[1],end[0]);
      return [{other,end:forward<=backward?end:end.reverse(),distance:Math.min(forward,backward)}];
    });
    const match=candidates.sort((a,b)=>a.distance-b.distance)[0];
    if (!match) continue;
    used.add(match.other);
    const width=({graphic:{width,matrix}})=>width*Math.hypot(matrix.a,matrix.b);
    shared.set(path,{start,end:match.end,fromWidth:width(path),toWidth:width(match.other)});
  }
  return {shared,newFades:newPaths.filter(path=>!used.has(path))};
}

function carriedDrawing(context,source,target,origin) {
  const pairs=correspondingPoints(source.atoms,target.atoms,point=>point);
  if (!pairs.length) return null;
  const fit=alignment(pairs);
  const local=fit.local.matrixTransform(origin), destination=fit.target.matrixTransform(origin);
  const matrix=origin.multiply(source.drawing.getScreenCTM());
  const graphics=[...source.drawing.querySelectorAll('path')].map(path=>readPath(context,path,origin,matrix));
  return (buffer,scaleX,scaleY,theme,travel)=>{
    const x=local.x+(destination.x-local.x)*travel, y=local.y+(destination.y-local.y)*travel;
    const scale=1+(fit.scale-1)*travel;
    const a=scale*Math.cos(fit.angle*travel), b=scale*Math.sin(fit.angle*travel);
    for (const graphic of graphics) {
      setPose(buffer,scaleX,scaleY,graphic.matrix,a,b,x-a*local.x+b*local.y,y-b*local.x-a*local.y);
      renderPath(buffer,graphic,graphic.shape,theme,graphic.mark ? .72 : 1);
    }
  };
}

export function morphMolecules(stage,outgoing,incoming,from,to,carried,duration) {
  const previous=drawings(outgoing,from), next=drawings(incoming,to);
  const bounds=stage.getBoundingClientRect();
  if (!bounds.width || !bounds.height || typeof Path2D!=='function') return null;
  // Paint only the moving artwork. The endpoint SVGs still supply sharp,
  // accessible structures and the verified coordinates for the transition.
  const overlay=document.createElement('canvas'), context=overlay.getContext('2d');
  if (!context) return null;
  overlay.className='tracker-molecule-morph';
  overlay.setAttribute('aria-hidden','true');
  overlay.width=Math.ceil(bounds.width*window.devicePixelRatio);
  overlay.height=Math.ceil(bounds.height*window.devicePixelRatio);
  const {width,height}=overlay;
  const scaleX=width/bounds.width, scaleY=height/bounds.height;
  const origin=new DOMMatrix().translate(-bounds.left,-bounds.top);
  const oldSlots=new Set(), newSlots=new Set();
  const persistent=carried.flatMap(([oldSlot,newSlot])=>{
    const left=previous.find(item=>item.slot===oldSlot), right=next.find(item=>item.slot===newSlot);
    if (!left || !right) return [];
    const drawOld=carriedDrawing(context,left,right,origin), drawNew=carriedDrawing(context,right,left,origin);
    if (!drawOld || !drawNew) return [];
    oldSlots.add(oldSlot);
    newSlots.add(newSlot);
    return [[drawOld,drawNew]];
  });
  let buffer;
  if (persistent.length) {
    // Blend carried molecules as a whole so overlapping strokes keep the
    // same opacity as they did when fading the original SVG groups.
    const canvas=document.createElement('canvas');
    canvas.width=width;
    canvas.height=height;
    buffer=canvas.getContext('2d');
    if (!buffer) return null;
  }

  const reactingBefore=previous.filter(item=>!oldSlots.has(item.slot));
  const reactingAfter=next.filter(item=>!newSlots.has(item.slot));
  const before=new Map(reactingBefore.flatMap(item=>[...item.mapped]));
  const after=new Map(reactingAfter.flatMap(item=>[...item.mapped]));
  if (!persistent.length && ![...before.keys()].some(id=>after.has(id))) return null;
  const oldPaths=motionPaths(context,reactingBefore,after,origin);
  const newPaths=motionPaths(context,reactingAfter,before,origin);
  const {shared,newFades}=sharedStrokes(oldPaths,newPaths,from,to);
  stage.append(overlay);
  stage.classList.add('tracker-morphing');
  const start=performance.now();
  let frame;
  function cancel() {
    cancelAnimationFrame(frame);
    stage.classList.remove('tracker-morphing');
    overlay.remove();
  }
  function draw(now) {
    const t=inside((now-start)/duration,0,1), travel=t*t*(3-2*t);
    const blend=inside((t-.32)/.36,0,1);
    const theme=document.documentElement.dataset.theme==='dark'?'dark':'light';
    context.resetTransform();
    context.clearRect(0,0,width,height);
    for (const path of oldPaths) {
      const stroke=shared.get(path);
      if (!stroke) {
        movingPath(context,scaleX,scaleY,path,theme,travel,path.attachmentChange?1-inside(t/.35,0,1):1-blend);
        continue;
      }
      const {start,end,fromWidth,toWidth}=stroke;
      setPose(context,scaleX,scaleY);
      context.beginPath();
      context.moveTo(start[0].x+(end[0].x-start[0].x)*travel,start[0].y+(end[0].y-start[0].y)*travel);
      context.lineTo(start[1].x+(end[1].x-start[1].x)*travel,start[1].y+(end[1].y-start[1].y)*travel);
      renderPath(context,path.graphic,null,theme,1,fromWidth+(toWidth-fromWidth)*travel);
    }
    for (const path of newFades) {
      movingPath(context,scaleX,scaleY,path,theme,1-travel,path.attachmentChange?inside((t-.65)/.35,0,1):blend);
    }
    // Keep the original silhouette until the already aligned drawings can
    // blend near the end of the move.
    if (buffer) {
      const carriedBlend=inside((t-.66)/.26,0,1);
      context.resetTransform();
      for (const [drawOld,drawNew] of persistent) {
        for (const [paint,position,alpha] of [[drawOld,travel,1-carriedBlend],[drawNew,1-travel,carriedBlend]]) {
          if (alpha<=0) continue;
          buffer.resetTransform();
          buffer.clearRect(0,0,width,height);
          paint(buffer,scaleX,scaleY,theme,position);
          context.globalAlpha=alpha;
          context.drawImage(buffer.canvas,0,0);
        }
      }
    }
    if (t<1) frame=requestAnimationFrame(draw);
    else cancel();
  }
  draw(start);
  return {cancel};
}
