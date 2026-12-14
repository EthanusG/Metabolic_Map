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
const mix=(a,b,t)=>new DOMPoint(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);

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

function motionPaths(artwork,opposite,origin,layer) {
  return artwork.flatMap(({drawing,atoms,identities,changes})=>{
    const paths=[...drawing.querySelectorAll('path')];
    const targets=graphicDestinations(paths,atoms,identities,opposite);
    return paths.map(path=>{
      const indices=atomIndices(path);
      const anchors=indices.flatMap(index=>{
        const start=atoms.get(index);
        if (!start) return [];
        return [{start:start.matrixTransform(origin),end:targets.get(index)?.matrixTransform(origin)}];
      });
      const mapped=anchors.filter(anchor=>anchor.end);
      const matrix=origin.multiply(path.getScreenCTM());
      const element=path.cloneNode();
      layer.append(element);
      const bond=indices.length===2 && indices.every(i=>opposite.has(identities[i])) &&
          !path.classList.contains('tracker-bond-mark')
        ? indices.map(index=>identities[index]).sort((a,b)=>a-b).join(':') : undefined;
      const bondIndex=[...path.classList].find(name=>name.startsWith('bond-'))?.slice(5);
      const change=changes?.[bondIndex];
      return {element,matrix,anchors,mapped,bond,attachmentChange:change==='formed' || change==='broken'};
    });
  });
}

function placePath(path,t,opacity) {
  const {element,matrix,mapped,anchors}=path;
  let transform=matrix;
  if (mapped.length) {
    const first=mapped[0], pivot=mix(first.start,first.end,t);
    // A bond follows both corresponding atoms. An unpaired end follows its
    // mapped neighbor while that stroke fades out or comes into view.
    const second=anchors.find(anchor=>anchor!==first);
    const start=first.start;
    let angle=0, scale=1;
    if (second?.end) {
      const from=second.start, to=mix(from,second.end,t);
      const dx=from.x-start.x, dy=from.y-start.y, u=to.x-pivot.x, v=to.y-pivot.y;
      const length=Math.hypot(dx,dy);
      if (length>.01) {
        angle=(Math.atan2(v,u)-Math.atan2(dy,dx))*180/Math.PI;
        scale=Math.hypot(u,v)/length;
      }
    }
    transform=new DOMMatrix().translate(pivot.x,pivot.y).rotate(angle).scale(scale)
      .translate(-start.x,-start.y).multiply(matrix);
  }
  element.setAttribute('transform',transform.toString());
  element.style.opacity=element.classList.contains('tracker-bond-mark')?opacity*.72:opacity;
}

function lineCoordinates({element,matrix}) {
  const d=element.getAttribute('d').trim();
  if (!/^M[\d.,\s-]+L[\d.,\s-]+$/.test(d)) return null;
  const [x1,y1,x2,y2]=d.match(/-?[\d.]+/g).map(Number);
  return [new DOMPoint(x1,y1).matrixTransform(matrix),new DOMPoint(x2,y2).matrixTransform(matrix)];
}

function sharedStrokes(oldPaths,newPaths,from,to) {
  const retained=side=>new Set(Object.values(side).flatMap(part=>part.bonds.map(edge=>edge.join(':'))));
  const before=retained(from), after=retained(to);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const used=new Set(), shared=[];
  for (const path of oldPaths) {
    if (!before.has(path.bond) || !after.has(path.bond)) continue;
    const start=lineCoordinates(path);
    if (!start) continue;
    const candidates=newPaths.filter(other=>other.bond===path.bond && !used.has(other) &&
      other.element.style.stroke===path.element.style.stroke).flatMap(other=>{
      const end=lineCoordinates(other);
      if (!end) return [];
      const forward=distance(start[0],end[0])+distance(start[1],end[1]);
      const backward=distance(start[0],end[1])+distance(start[1],end[0]);
      return [{other,end:forward<=backward?end:end.reverse(),distance:Math.min(forward,backward)}];
    });
    const match=candidates.sort((a,b)=>a.distance-b.distance)[0];
    if (!match) continue;
    used.add(path);
    used.add(match.other);
    match.other.element.remove();
    path.element.removeAttribute('transform');
    path.element.dataset.morphShared='';
    const width=({element,matrix})=>parseFloat(element.style.strokeWidth)*Math.hypot(matrix.a,matrix.b);
    shared.push({element:path.element,start,end:match.end,fromWidth:width(path),toWidth:width(match.other)});
  }
  return {shared,oldFades:oldPaths.filter(path=>!used.has(path)),newFades:newPaths.filter(path=>!used.has(path))};
}

function carriedDrawing(source,target,origin,layer) {
  const pairs=correspondingPoints(source.atoms,target.atoms,point=>point);
  if (!pairs.length) return null;
  const paths=source.drawing.cloneNode(true);
  // Atom anchors are used for positioning and are invisible in the drawing.
  for (const anchor of paths.querySelectorAll('ellipse[class^="atom-"]')) anchor.remove();
  const start=origin.multiply(source.drawing.getScreenCTM());
  const fit=alignment(pairs);
  const local=fit.local.matrixTransform(origin), destination=fit.target.matrixTransform(origin);
  layer.append(paths);
  return (travel,opacity)=>{
    const pivot=mix(local,destination,travel);
    const matrix=new DOMMatrix().translate(pivot.x,pivot.y).rotate(fit.angle*180/Math.PI*travel)
      .scale(1+(fit.scale-1)*travel).translate(-local.x,-local.y).multiply(start);
    paths.setAttribute('transform',matrix.toString());
    paths.style.opacity=opacity;
  };
}

export function morphMolecules(stage,outgoing,incoming,from,to,carried,duration) {
  const previous=drawings(outgoing,from), next=drawings(incoming,to);
  const bounds=stage.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return null;
  const overlay=svgElement('svg'), oldLayer=svgElement('g'), newLayer=svgElement('g');
  const carriedLayer=svgElement('g');
  overlay.setAttribute('class','tracker-molecule-morph');
  overlay.setAttribute('aria-hidden','true');
  overlay.setAttribute('viewBox','0 0 '+bounds.width+' '+bounds.height);
  overlay.append(oldLayer,newLayer,carriedLayer);
  const origin=new DOMMatrix().translate(-bounds.left,-bounds.top);
  const oldSlots=new Set(), newSlots=new Set();
  const persistent=carried.flatMap(([oldSlot,newSlot])=>{
    const left=previous.find(item=>item.slot===oldSlot), right=next.find(item=>item.slot===newSlot);
    if (!left || !right) return [];
    const group=svgElement('g');
    group.dataset.morphCarried='';
    const drawOld=carriedDrawing(left,right,origin,group), drawNew=carriedDrawing(right,left,origin,group);
    if (!drawOld || !drawNew) return [];
    carriedLayer.append(group);
    oldSlots.add(oldSlot);
    newSlots.add(newSlot);
    return [(travel,blend)=>{
      drawOld(travel,1-blend);
      drawNew(1-travel,blend);
    }];
  });

  const reactingBefore=previous.filter(item=>!oldSlots.has(item.slot));
  const reactingAfter=next.filter(item=>!newSlots.has(item.slot));
  const before=new Map(reactingBefore.flatMap(item=>[...item.mapped]));
  const after=new Map(reactingAfter.flatMap(item=>[...item.mapped]));
  if (!persistent.length && ![...before.keys()].some(id=>after.has(id))) return null;
  const oldPaths=motionPaths(reactingBefore,after,origin,oldLayer);
  const newPaths=motionPaths(reactingAfter,before,origin,newLayer);
  const {shared,oldFades,newFades}=sharedStrokes(oldPaths,newPaths,from,to);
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
    for (const {element,start,end,fromWidth,toWidth} of shared) {
      const a=mix(start[0],end[0],travel), b=mix(start[1],end[1],travel);
      element.setAttribute('d','M '+a.x+' '+a.y+' L '+b.x+' '+b.y);
      element.style.strokeWidth=fromWidth+(toWidth-fromWidth)*travel+'px';
    }
    for (const path of oldFades) placePath(path,travel,path.attachmentChange?1-inside(t/.35,0,1):1-blend);
    for (const path of newFades) placePath(path,1-travel,path.attachmentChange?inside((t-.65)/.35,0,1):blend);
    // Keep the original silhouette through the move and blend only between
    // the two already-aligned drawings near the end.
    for (const retain of persistent) retain(travel,inside((t-.66)/.26,0,1));
    if (t<1) frame=requestAnimationFrame(draw);
    else cancel();
  }
  draw(start);
  return {cancel};
}
