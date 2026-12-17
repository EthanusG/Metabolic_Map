import { trackerMappings } from './tracker-mappings.mjs';
import { drawingGroups, trackerRelays as relays } from './tracker-relays.mjs';

const ns='http://www.w3.org/2000/svg';
const invert={formed:'broken',broken:'formed',order:'order'};

function reversed(entry) {
  const terms=entry.terms && Object.fromEntries(Object.entries(entry.terms).map(([id,n])=>[id,-n]));
  const reverse=side=>Object.fromEntries(Object.entries(side).map(([id,part])=>[id,{
    ...part,changes:Object.fromEntries(Object.entries(part.changes).map(([bond,kind])=>[bond,invert[kind]])),
  }]));
  return {...entry,terms,before:reverse(entry.after),after:reverse(entry.before)};
}

// Reuse only the documented half reactions. The reaction signature is
// checked again below, including when an itinerary runs in reverse.
const combined=(...pairs)=>({
  before:Object.assign({},...pairs.map(pair=>pair.before)),
  after:Object.assign({},...pairs.map(pair=>pair.after)),
});
// Some cell profiles use their own reaction IDs. Only share a projection
// if the complete signed chemical equation passes atomMapping's check.
// For aldolase and GAPDH the old core maps cover the sugar portion only.
const trioseJoin={...reversed(trackerMappings.ald),terms:{dhap:-1,gap:-1,fbp:1}};
const supplementary={
  aldh6:trackerMappings.mmsaHep,
  aldC:trioseJoin, aldF:trioseJoin,
  gapdhPlant:{...reversed(trackerMappings.gapdh),terms:{bpg:-1,nadph:-1,gap:1,nadp:1,pi:1,h:-1}},
  fbpC:trackerMappings.fbpase, fbpPlant:trackerMappings.fbpase,
  tkPlant2:reversed(trackerMappings.tkt1), rpiPlant:reversed(trackerMappings.rpi),
  nadpme:trackerMappings.me1,
  plastidAc:trackerMappings.fasAc, plastidKas:trackerMappings.fasCond,
  plastidKAR:trackerMappings.fasKR, plastidHAD:trackerMappings.fasDH,
  plastidENR:trackerMappings.fasER, plastidFatB:trackerMappings.fasTE,
  seedMdh:trackerMappings.mdh, bmdh:trackerMappings.mdh, seedSDH:trackerMappings.sdh,
  seedUGP:trackerMappings.ugp, seedGlyk:trackerMappings.glyk, seedGpd:reversed(trackerMappings.gpd),
  fnr:{...reversed(relays.nadp),terms:{nadp:-1,fdRed:-2,fdOx:2,nadph:1,h:-1}},
  fdNad:{...reversed(relays.nad),terms:{nad:-1,bfdr:-2,nadh:1,bfd:2,h:-1}},

  // An ATP to ADP query follows the donor side of this kinase.
  ndkGTP:{...trackerMappings.ndkGTP,...combined(trackerMappings.ndkGTP,relays.adenylate)},
  qdpr:{terms:{bh2:-1,nadh:-1,bh4:1,nad:1,h:-1},...relays.pterin},
  pah:{...trackerMappings.pah,...combined(trackerMappings.pah,
    {before:relays.pterin.after,after:relays.pterin.before})},
  complex1:{terms:{nadh:-1,q:-1,h:-1,nad:1,qh2:1},...combined(relays.nad,relays.quinone)},
  complex3:{terms:{qh2:-1,cytOx:-2,h:2,q:1,cytRed:2},
    before:relays.quinone.after,after:relays.quinone.before},
  etfdh:{terms:{etfh2:-1,q:-1,etf:1,qh2:1},...relays.quinone},
  txnrd1:{terms:{trxox:-1,nadph:-1,trx:1,nadp:1,h:-1},...relays.nadp},
  atpSynthase:{terms:{adp:-3,pi:-3,h:-3,atp:3,h2o:3},...relays.phosphate},
  glycineCleavage:{terms:{gly:-1,thf:-1,nad:-1,co2:1,ammonium:1,mthf:1,nadh:1},...relays.glycine},
  tryptophanOxoadipate:{terms:{aminomuconate:-1,nadh:-1,oxoadipate:1,nad:1,ammonium:1,h2o:-1,h:-2},
    ...relays.aminomuconate},
  // The asymmetric carrier can move even though the two ends of succinate
  // and the two halves of the disulfide remain unassigned.
  sdh:{...trackerMappings.sdh,...combined(trackerMappings.sdh,relays.quinone)},
  gsr:{...trackerMappings.gsr,...combined(trackerMappings.gsr,relays.nadp)},
};

export function atomMapping(frame) {
  if (frame?.allowAtomMapping===false) return undefined;
  const entry=supplementary[frame?.id] || trackerMappings[frame?.id];
  if (entry?.terms && (!frame.chemicals || Object.entries(entry.terms).some(([id,n])=>frame.chemicals[id]!==n) ||
      Object.entries(frame.chemicals).some(([id,n])=>n && entry.terms[id]!==n))) return undefined;
  if (!entry || frame.count>0) return entry;
  return reversed(entry);
}

export function markBonds(svg,changes,duration=0) {
  const animations=[];
  const fade=(mark,leaving)=>{
    const animation=mark.animate(leaving?[{opacity:.72},{opacity:0}]:[{opacity:0},{opacity:.72}],
      {duration,easing:'ease-in-out'});
    if (leaving) animation.onfinish=animation.oncancel=()=>mark.remove();
    animations.push(animation);
  };
  const retained=new Set();
  for (const mark of svg.querySelectorAll('.tracker-bond-mark')) {
    const bond=[...mark.classList].find(name=>name.startsWith('bond-')).slice(5);
    if (duration && changes?.[bond]===mark.dataset.change && !mark.getAnimations().length) {
      retained.add(bond);
    } else if (duration && !mark.getAnimations().length) fade(mark,true);
    else mark.remove();
  }
  for (const [bond,kind] of Object.entries(changes || {})) {
    if (retained.has(bond)) continue;
    for (const path of svg.querySelectorAll('path.bond-'+bond+':not(.tracker-bond-mark)')) {
      const mark=path.cloneNode();
      mark.classList.add('tracker-bond-mark');
      mark.dataset.change=kind;
      path.before(mark);
      if (duration) fade(mark,false);
    }
  }
  return animations;
}

const svgElement=name=>document.createElementNS(ns,name);
const atomIndices=path=>[...path.classList]
  .filter(name=>name.startsWith('atom-')).map(name=>Number(name.slice(5)));
const mean=points=>new DOMPoint(points.reduce((sum,point)=>sum+point.x,0)/points.length,
  points.reduce((sum,point)=>sum+point.y,0)/points.length);
const inside=(value,min,max)=>Math.max(min,Math.min(max,value));

const ringSites=new WeakMap();

export function prepareDepiction(svg,rings=[]) {
  ringSites.set(svg,rings);
  const drawing=svgElement('g');
  drawing.setAttribute('class','tracker-depiction');
  for (const path of svg.querySelectorAll('path')) {
    for (const paint of ['stroke','fill']) {
      const value=path.style[paint] || path.getAttribute(paint);
      if (value && value!=='none') path.style[paint]='currentColor';
    }
  }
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
    const local=localAtoms(drawing), identities=part?.atoms.slice() || [];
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

// Symmetric groups have no unique atom mapping. Register their drawings
// as units about the center and *undirected* axis of a conserved group.
// These indices are local drawing anchors, never part of atomMapping().
const fumarateAxis=['fum',[3,4],'mal',[3,4]];
const succinateAxis=['suc',[3,4],'fum',[3,4]];
const citrateAxis=['cit',[4,10],'icit',[4,5]];
const lyaseAxis=['icit',[3,4],'suc',[3,4]];
const bisphosphateCenter=['rubp',[4,14],'pg3',[7]];
const anchors={
  seedAco:citrateAxis, baco:citrateAxis, icl:lyaseAxis, bicl:lyaseAxis,
  rubisco:bisphosphateCenter, rubiscoO:bisphosphateCenter,
  thiolysisKet:['aacoa',[1,3],'accoa',[0,1]],
  atgl:['tag',[18,20],'dag',[18,20]],
  pancreaticLipase:['tag',[15,22],'fatty',[15]],
  fixN:['n2',[0,1],'ammonium',[0]],
  scs:['succoa',[50,51],'suc',[3,4]],
  sdh:succinateAxis, seedSDH:succinateAxis,
  fum:fumarateAxis, fumc:fumarateAxis, seedFum:fumarateAxis,
  adsl2:['adenylosuc',[3,4],'fum',[3,4]],
  sqle:['squalene',[8,9],'oxidosqualene',[8,9]],
  gpx1:['gsh',[9],'gssg',[9,10]],
  gsr:['gssg',[9,10],'gsh',[9]],
  peroxCatalase:['peroxide#2',[0,1],'o2',[0,1]],
  complex4:['o2',[0,1],'h2o',[0]],
};

export function groupPairs(previous,next) {
  if (next.before) {
    // One aggregate label (e.g. 2× FPP) can unfold into its two copies
    // before condensation. No individual identity is assigned to either.
    const [source]=previous.molecules, copies=next.molecules;
    if (previous.molecules.length!==1 || copies.length<2 || source.nameOnly ||
        !copies.every(m=>m.id===source.id && m.structure===source.structure) ||
        copies.reduce((n,m)=>n+m.amount,0)!==source.amount) return [];
    return copies.map((_,i)=>[0,i]);
  }
  const reverse=next.count<0;
  if (drawingGroups[next.id]) {
    // Use the actual consumed/produced pools. Another copy of the same
    // chemical can be visible in a different compartment at this step.
    const slot=(frame,terms,name)=>frame.molecules.findIndex(m=>m.chemical===name &&
      !m.nameOnly && !m.structure && terms.some(([id])=>id===m.id));
    return drawingGroups[next.id].flatMap(([a,left,b,right])=>{
      const i=slot(previous,next.inputs,reverse?b:a), j=slot(next,next.outputs,reverse?a:b);
      return i<0 || j<0?[]:[[i,j,reverse?right:left,reverse?left:right]];
    });
  }
  // If acetyl-CoA is the only displayed substrate, align to the center
  // of citrate without selecting either of its equivalent arms.
  const acetylOnly=next.id==='cs' && !(reverse?next:previous).molecules.some(m=>m.chemical==='oaa');
  const row=acetylOnly?['accoa',[0,1],'cit',[4]]:anchors[next.id];
  if (!row) return [];
  // Where AMP is shown, the verified adenylate correspondence takes priority.
  if (next.id==='adsl2' && [...previous.molecules,...next.molecules].some(m=>m.chemical==='amp')) return [];
  const [a,left,b,right]=row;
  const slot=(frame,name)=>frame.molecules.findIndex(m=>!m.nameOnly && (m.part || m.chemical)===name);
  const i=slot(previous,reverse?b:a),j=slot(next,reverse?a:b);
  return i<0 || j<0?[]:[[i,j,reverse?right:left,reverse?left:right]];
}

function groupFit(source,target,sourceIndices,targetIndices) {
  const a=sourceIndices.map(i=>source.get(i)),b=targetIndices.map(i=>target.get(i));
  if (!a.every(Boolean) || !b.every(Boolean)) return null;
  let angle=0,scale=1;
  if (a.length===2 && b.length===2) {
    const axis=([p,q])=>Math.atan2(q.y-p.y,q.x-p.x);
    const length=([p,q])=>Math.hypot(q.x-p.x,q.y-p.y);
    // Modulo pi. Interchanging the equivalent ends must have no effect.
    const delta=2*(axis(b)-axis(a));
    angle=Math.atan2(Math.sin(delta),Math.cos(delta))/2;
    scale=length(b)/length(a);
  }
  return {local:mean(a),target:mean(b),angle,scale};
}

// Drawing references stay local. Only the selected matching paths move
// together, with no new bond marks or chemical assignments in the itinerary.
function pairedDrawings(outgoing,incoming,from,to,pairs) {
  const previous=drawings(outgoing,from), next=drawings(incoming,to);
  let key=-1;
  const carried=pairs.filter(([i,j,left,right])=>{
    if (!left || left.length<=2) return true;
    const a=previous.find(item=>item.slot===i), b=next.find(item=>item.slot===j);
    if (!a || !b) return false;
    for (const [n,index] of left.entries()) {
      if (!a.atoms.has(index) || !b.atoms.has(right[n])) continue;
      a.identities[index]=b.identities[right[n]]=key;
      a.mapped.set(key,a.atoms.get(index));
      b.mapped.set(key,b.atoms.get(right[n]));
      key--;
    }
    return false;
  });
  return {previous,next,carried};
}

export function alignMolecules(outgoing,incoming,from,to,links) {
  const {previous,next,carried}=pairedDrawings(outgoing,incoming,from,to,links);
  const oneToOne=previous.length===1 && next.length===1;
  const byDestination=new Map(carried.map(pair=>[pair[1],pair]));
  // With two columns, keep each product on the side of the structure
  // contributing its main fragment. Do not reorder the route or its pools.
  const origins=next.map(({slot,identities})=>{
    const source=byDestination.get(slot)?.[0];
    const points=previous.flatMap(item=>source!==undefined
      ? (item.slot===source?[...item.atoms.values()]:[])
      : identities.filter(id=>id && item.mapped.has(id)).map(id=>item.mapped.get(id)));
    return points.length?mean(points).x:undefined;
  });
  const swap=origins.length===2 && incoming.children.length===2 && origins[0]>origins[1]+8 &&
    !incoming.querySelector('.tracker-molecule-expanded');
  const positions=[...incoming.children].map((item,slot)=>{
    if (item.classList.contains('tracker-molecule-expanded')) return null;
    const picture=next.find(drawing=>drawing.slot===slot);
    if (!picture) return null;
    const {svg,drawing,local,identities}=picture;
    const inverse=svg.getScreenCTM().inverse();
    const toLocal=point=>point.matrixTransform(inverse);
    const [origin,,left,right]=byDestination.get(picture.slot) || [];
    const sameStructure=previous.find(({slot})=>slot===origin);
    // A retained molecule keeps its orientation. A product takes its pose
    // from the reactant with which it shares the most mapped atoms.
    const candidates=sameStructure?[correspondingPoints(local,sameStructure.atoms,toLocal)]:
      previous.map(({mapped})=>identities.flatMap((id,index)=>
        id && mapped.has(id) && local.has(index)?[[local.get(index),toLocal(mapped.get(id))]]:[]));
    const main=candidates.sort((a,b)=>b.length-a.length)[0];
    const pairs=next.length===1 && candidates[1]?.length>=3 ? candidates.flat() : main;
    const fit=left && sameStructure
      ? groupFit(local,new Map([...sameStructure.atoms].map(([i,p])=>[i,toLocal(p)])),right,left)
      : pairs?.length>=2?alignment(pairs):null;
    if (!fit) return null;
    const {angle,scale:alignedScale,local:anchor,target}=fit;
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
  return {positions,swap};
}

export function poseMolecules(slide,poses) {
  for (const [index,item] of [...slide.children].entries()) {
    if (poses?.swap && index===0) item.style.order='1';
    const pose=poses?.positions[index], drawing=item.querySelector('.tracker-depiction');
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

// Interpolating the vertices of two opposite views can flatten a ring
// into a line. Preserve the silhouette of each such ring and blend its
// existing stereochemical drawing at the moving center. Never reflect an SVG.
function protectRings({svg,atoms,identities},destinations,oppositeRings,neighbors) {
  const fixed=new Set();
  const area=points=>points.reduce((sum,p,i)=>{
    const q=points[(i+1)%points.length];
    return sum+p.x*q.y-p.y*q.x;
  },0);
  for (const ring of ringSites.get(svg) || []) {
    if (!ring.every(i=>destinations.has(i))) continue;
    const ids=ring.map(i=>identities[i]);
    if (!oppositeRings.some(other=>other.length===ring.length && ids.every(id=>other.includes(id)))) continue;
    const a=ring.map(i=>atoms.get(i)), b=ring.map(i=>destinations.get(i));
    const start=area(a),end=area(b);
    const halfway=area(a.map((p,i)=>mean([p,b[i]])));
    if (start*end>0 && Math.abs(halfway)>.45*Math.sqrt(start*end)) continue;
    const center=mean(a),target=mean(b);
    const scale=Math.sqrt(Math.abs(end/start));
    if (!Number.isFinite(scale) || !scale) continue;
    for (const i of ring) {
      for (const site of [i,...neighbors.get(i)]) {
        if (fixed.has(site) || !destinations.has(site)) continue;
        const point=atoms.get(site);
        fixed.add(site);
        destinations.set(site,new DOMPoint(target.x+(point.x-center.x)*scale,target.y+(point.y-center.y)*scale));
      }
    }
  }
  return fixed;
}

function graphicDestinations(paths,art,opposite,oppositeRings) {
  const {atoms,identities}=art;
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
  const fixed=protectRings(art,mapped,oppositeRings,neighbors);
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
    // Small incoming donors such as phosphate may have just one verified
    // atom. Their unassigned periphery recedes as it approaches the product.
    const scale=mapped.size===1 && atoms.size>1 ? .25 : 1;
    targets.set(i,new DOMPoint(after.x+(point.x-before.x)*scale,after.y+(point.y-before.y)*scale));
  }
  return {targets,fixed};
}

function readPath(path,origin,matrix) {
  const data=path.getAttribute('d').trim();
  const mark=path.classList.contains('tracker-bond-mark');
  const {style}=path;
  return {
    data, mark, shape:new Path2D(data),
    matrix:path.hasAttribute('transform')?origin.multiply(path.getScreenCTM()):matrix,
    stroke:mark?getComputedStyle(path).stroke:style.stroke && style.stroke!=='none',
    fill:!mark && style.fill && style.fill!=='none',
    fillRule:style.fillRule || 'nonzero',
    width:mark?6:parseFloat(style.strokeWidth) || 0,
    lineCap:style.strokeLinecap || 'butt',
    lineJoin:style.strokeLinejoin || 'miter',
    miterLimit:Number(style.strokeMiterlimit) || 4,
  };
}

function motionPaths(artwork,other,origin) {
  const opposite=new Map(other.flatMap(item=>[...item.mapped]));
  const oppositeRings=other.flatMap(({svg,identities})=>(ringSites.get(svg) || [])
    .map(ring=>ring.map(i=>identities[i])));
  return artwork.flatMap(art=>{
    const {drawing,local,atoms,identities,changes}=art;
    const paths=[...drawing.querySelectorAll('path')];
    const {targets,fixed}=graphicDestinations(paths,art,opposite,oppositeRings);
    const matrix=origin.multiply(drawing.getScreenCTM());
    return paths.map(path=>{
      const indices=atomIndices(path);
      // RDKit inserts tiny unlabelled joins at some vertices. Carry their
      // center with the matching atom so they cannot float free mid-morph.
      if (!indices.length) {
        const numbers=path.getAttribute('d').match(/-?[\d.]+/g);
        if (numbers?.length===6) {
          const [, ,x,y]=numbers.map(Number);
          for (const [i,p] of local) if (Math.hypot(p.x-x,p.y-y)<.15) {
            indices.push(i);
            break;
          }
        }
      }
      const anchors=indices.flatMap(index=>{
        const start=atoms.get(index), end=targets.get(index);
        return start?[{start:start.matrixTransform(origin),end:end?.matrixTransform(origin)}]:[];
      });
      const first=anchors.find(anchor=>anchor.end);
      const second=anchors.find(anchor=>anchor!==first);
      const bond=indices.length===2 && indices.every(i=>!fixed.has(i) && opposite.has(identities[i])) &&
          !path.classList.contains('tracker-bond-mark')
        ? indices.map(index=>identities[index]).sort((a,b)=>a-b).join(':') : undefined;
      const bondIndex=[...path.classList].find(name=>name.startsWith('bond-'))?.slice(5);
      const change=changes?.[bondIndex];
      // A bond between separating fragments must disappear before it
      // stretches across the card, especially for a filled stereo wedge.
      const separates=second?.end && Math.hypot(first.end.x-second.end.x,first.end.y-second.end.y)>
        3*Math.hypot(first.start.x-second.start.x,first.start.y-second.start.y);
      return {graphic:readPath(path,origin,matrix),first,second:separates?undefined:second,
        bond:separates?undefined:bond,attachmentChange:separates || change==='formed' || change==='broken'};
    });
  });
}

function renderPath(context,graphic,geometry,ink,opacity,width=graphic.width) {
  context.globalAlpha=opacity;
  if (graphic.fill && geometry) {
    context.fillStyle=ink;
    context.fill(geometry,graphic.fillRule);
  }
  if (graphic.stroke && width) {
    context.strokeStyle=graphic.mark?graphic.stroke:ink;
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

function movingPath(context,scaleX,scaleY,{graphic,first,second},ink,t,opacity) {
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
  renderPath(context,graphic,graphic.shape,ink,graphic.mark?opacity*.72:opacity);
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
      other.graphic.stroke===path.graphic.stroke).flatMap(other=>{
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

function carriedDrawing(source,target,origin,left,right) {
  const pairs=correspondingPoints(source.atoms,target.atoms,point=>point);
  const fit=left?groupFit(source.atoms,target.atoms,left,right):pairs.length?alignment(pairs):null;
  if (!fit) return null;
  const local=fit.local.matrixTransform(origin), destination=fit.target.matrixTransform(origin);
  const matrix=origin.multiply(source.drawing.getScreenCTM());
  const graphics=[...source.drawing.querySelectorAll('path')].map(path=>readPath(path,origin,matrix));
  return (buffer,scaleX,scaleY,ink,travel)=>{
    const x=local.x+(destination.x-local.x)*travel, y=local.y+(destination.y-local.y)*travel;
    const scale=1+(fit.scale-1)*travel;
    const a=scale*Math.cos(fit.angle*travel), b=scale*Math.sin(fit.angle*travel);
    for (const graphic of graphics) {
      setPose(buffer,scaleX,scaleY,graphic.matrix,a,b,x-a*local.x+b*local.y,y-b*local.x-a*local.y);
      renderPath(buffer,graphic,graphic.shape,ink,graphic.mark ? .72 : 1);
    }
  };
}

export function morphMolecules(stage,outgoing,incoming,from,to,links,duration) {
  const {previous,next,carried}=pairedDrawings(outgoing,incoming,from,to,links);
  const bounds=stage.getBoundingClientRect();
  if (!bounds.width || !bounds.height || typeof Path2D!=='function') return null;
  // Paint only the moving artwork. The endpoint SVGs still supply sharp,
  // accessible structures and the verified coordinates for the transition.
  const overlay=document.createElement('canvas'), context=overlay.getContext('2d');
  if (!context) return null;
  overlay.className='tracker-molecule-morph';
  overlay.setAttribute('aria-hidden','true');
  // The card can grow or shrink between one and multiple rows. Keep a
  // fixed drawing surface so that resizing never stretches the structures.
  overlay.style.height=bounds.height+'px';
  overlay.width=Math.ceil(bounds.width*window.devicePixelRatio);
  overlay.height=Math.ceil(bounds.height*window.devicePixelRatio);
  const {width,height}=overlay;
  const scaleX=width/bounds.width, scaleY=height/bounds.height;
  const origin=new DOMMatrix().translate(-bounds.left,-bounds.top);
  const oldSlots=new Set(), newSlots=new Set();
  const persistent=carried.flatMap(([oldSlot,newSlot,oldAxis,newAxis])=>{
    const left=previous.find(item=>item.slot===oldSlot), right=next.find(item=>item.slot===newSlot);
    if (!left || !right) return [];
    const drawOld=carriedDrawing(left,right,origin,oldAxis,newAxis);
    const drawNew=carriedDrawing(right,left,origin,newAxis,oldAxis);
    if (!drawOld || !drawNew) return [];
    oldSlots.add(oldSlot);
    newSlots.add(newSlot);
    return [[drawOld,drawNew,Boolean(oldAxis)]];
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
  if (!persistent.length && !reactingBefore.some(item=>[...item.mapped.keys()].some(id=>
    reactingAfter.some(target=>target.mapped.has(id))))) return null;
  const oldPaths=motionPaths(reactingBefore,reactingAfter,origin);
  const newPaths=motionPaths(reactingAfter,reactingBefore,origin);
  const {shared,newFades}=sharedStrokes(oldPaths,newPaths,from,to);
  stage.append(overlay);
  stage.classList.add('tracker-morphing');
  const start=performance.now();
  let frame, appearance, ink;
  function cancel() {
    cancelAnimationFrame(frame);
    stage.classList.remove('tracker-morphing');
    overlay.remove();
  }
  function draw(now) {
    const t=inside((now-start)/duration,0,1), travel=t*t*(3-2*t);
    const blend=inside((t-.32)/.36,0,1);
    if (!ink || appearance!==document.documentElement.dataset.theme) {
      appearance=document.documentElement.dataset.theme;
      ink=getComputedStyle((previous[0] || next[0]).drawing).color;
    }
    context.resetTransform();
    context.clearRect(0,0,width,height);
    for (const path of oldPaths) {
      const stroke=shared.get(path);
      if (!stroke) {
        movingPath(context,scaleX,scaleY,path,ink,travel,path.attachmentChange?1-inside(t/.35,0,1):1-blend);
        continue;
      }
      const {start,end,fromWidth,toWidth}=stroke;
      setPose(context,scaleX,scaleY);
      context.beginPath();
      context.moveTo(start[0].x+(end[0].x-start[0].x)*travel,start[0].y+(end[0].y-start[0].y)*travel);
      context.lineTo(start[1].x+(end[1].x-start[1].x)*travel,start[1].y+(end[1].y-start[1].y)*travel);
      renderPath(context,path.graphic,null,ink,1,fromWidth+(toWidth-fromWidth)*travel);
    }
    for (const path of newFades) {
      movingPath(context,scaleX,scaleY,path,ink,1-travel,path.attachmentChange?inside((t-.65)/.35,0,1):blend);
    }
    // Keep the original silhouette until the already aligned drawings can
    // blend near the end of the move.
    if (buffer) {
      const carriedBlend=inside((t-.66)/.26,0,1);
      context.resetTransform();
      for (const [drawOld,drawNew,group] of persistent) {
        const mix=group?blend:carriedBlend;
        for (const [paint,position,alpha] of [[drawOld,travel,1-mix],[drawNew,1-travel,mix]]) {
          if (alpha<=0) continue;
          buffer.resetTransform();
          buffer.clearRect(0,0,width,height);
          paint(buffer,scaleX,scaleY,ink,position);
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
