// Transient whole-cell drawing for uninterrupted motion. The SVG owns
// interaction, exact typesetting, route selection and detailed chemistry.
// This layer replays its cached curves and styles in the visible rectangle.
import {captionSize,minorMetaboliteFontSize} from './hepatocyte-labels.mjs';

const style=el=>getComputedStyle(el);
const emphasized=el=>el.classList.contains('selected') || el.classList.contains('search-match');

function lettering({textNode:text,widths}) {
  const s=style(text);
  return {
    ink:s.fill,halo:s.stroke,weight:parseFloat(s.strokeWidth),
    font:s.fontWeight+' '+s.fontSize+' '+s.fontFamily,
    // Canvas ignores "normal" and would retain the previous title's tracking.
    spacing:s.letterSpacing==='normal'?'0px':s.letterSpacing,
    align:text.getAttribute('text-anchor'),
    lines:Array.from(text.children,(t,i)=>({text:t.textContent,x:+t.getAttribute('x'),y:+t.getAttribute('y'),width:widths[i]})),
  };
}

function prepare(map,{labels,stations,lanes}) {
  const arrow=id=>map.querySelector('#arrow-'+id+' path');
  const tones=new Map();
  const roads=[...lanes].sort((a,b)=>a.order-b.order).map(lane=>{
    const tone=lane.guide?'secondary':lane.tone;
    if (!tones.has(tone)) tones.set(tone,style(arrow(tone)).fill);
    return {lane,tone,color:tones.get(tone)};
  });
  // Selected reactions use their centerline, signed itineraries use
  // their actual lane. The SVG already carries those exact paths.
  const centers=roads.filter(({lane})=>!lane.guide && !lane.reverse).map(({lane})=>{
    return {group:lane.paths[1].parentElement,d:lane.center};
  });
  const titles=labels.map(item=>({
    item,station:item.group.closest('.metabolite'),
    full:lettering(item),compact:item.short && lettering(item.short),
  }));
  const stationTitles=new Map(titles.filter(t=>t.station).map(t=>[t.item.landmark.station,t.item]));
  const marks=stations.map(({el,node,key})=>{
    const dot=el.querySelector('.node-dot');
    return {el,node,title:stationTitles.get(key),dx:parseFloat(node.dx),dy:parseFloat(node.dy)-.35,
      detail:el.classList.contains('corridor-detail'),district:el.classList.contains('district-detail'),
      color:style(dot).fill,radius:+dot.getAttribute('r')};
  });
  const ground=Array.from(map.querySelectorAll('[data-compartment]'),el=>{
    const css=style(el);
    const kind=el.dataset.compartment;
    return {path:new Path2D(el.getAttribute('d')),color:css.fill,stroke:css.stroke,
      width:kind==='innerMito'?1.55:kind==='cell'?1.65:1.15,
      detailed:['innerMito','outerMito','lysosome','peroxisome'].includes(kind)};
  });
  const text=style(map.querySelector('.node-name'));
  const css=style(map);
  const side=style(arrow('secondary')).fill;
  return {ground,roads,titles,marks,centers,side,
    branchFont:'660 '+minorMetaboliteFontSize+'px '+text.fontFamily,branchInk:css.color,
    selection:css.getPropertyValue('--route-highlight').trim(),
    arrow:new Path2D(arrow('cat').getAttribute('d')),
    background:style(map).backgroundColor,ink:text.fill,halo:text.stroke,font:text.fontWeight,
    family:text.fontFamily,accent:style(map.querySelector('.node-halo')).stroke,levels:new Map(),early:new Map()};
}

// Keep the exact directed cubic and the even-odd overpass from the SVG.
// Samples bound the visible work. Marker angles use the exact end tangents.
function compile(scene,cache,level,tier,early=false) {
  const key=level*3+tier;
  const levels=early?cache.early:cache.levels;
  if (levels.has(key)) return levels.get(key);
  const clips=scene.clips(level,tier,early);
  const paths=[];
  for (const {lane,tone,color} of cache.roads) {
    const s=lane.guide || scene.streets[lane.id];
    if (early ? !scene.groups.visible(s,tier) : tier<(s.detail?2:s.district?1:0)) continue;
    const {d,points,angle}=lane.curves[level];
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    for (const [x,y] of points) {
      left=Math.min(left,x);
      top=Math.min(top,y);
      right=Math.max(right,x);
      bottom=Math.max(bottom,y);
    }
    const [x,y]=points.at(-1);
    const clip=clips[lane.index];
    paths.push({path:new Path2D(d),clip:clip && new Path2D(clip),left,top,right,bottom,
      halo:lane.paths[1],group:scene.groups.groupOf(s),
      x,y,angle,s,color,transport:tone==='transport',dashes:lane.dashes,
      arrow:lane.arrow,guide:lane.guide});
  }
  levels.set(key,paths);
  return paths;
}

// Route state is stable for a gesture. The app settles the camera before
// changing selection, stepping the Tracker or rebuilding search results.
// Read the actual signed SVG lanes, including ones parked offscreen.
function readSelection(map,scene,cache) {
  const tracking=map.closest('[data-tracking]');
  cache.visibleTitles=cache.titles.filter(({item})=>!item.landmark.selectionOnly || item.group.classList.contains('on-route'));
  cache.traces=new Map();
  for (const {lane} of cache.roads) {
    const halo=lane.paths[1];
    if (lane.guide) {
      if (halo.classList.contains('on-route')) cache.traces.set(halo,.63);
      continue;
    }
    const group=halo.parentElement, direction=group.dataset.routeDirection;
    if (!direction) continue;
    const traced=direction==='traced' ? halo.classList.contains('route-traced')
      : direction===(lane.reverse?'reverse':'forward');
    if (!traced) continue;
    const active=group.classList.contains('tracker-step');
    cache.traces.set(halo,tracking ? (active ? .9 : .23) : .63);
  }
  cache.earlyBranches=scene.branches.filter(b=>{
    b.picked=emphasized(b.el);
    b.endpoint=b.el.classList.contains('route-endpoint');
    b.selected=b.el.classList.contains('selected');
    return b.picked || b.endpoint;
  });
}

// Canvas has no textPath. Keep curved labels in SVG, using the same
// measured bounds as the live map. A parked source may have no parent,
// so copy its guide alongside the label and leave the hit target behind.
function captionOverlay(canvas,enzymes) {
  const svgNode=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag);
  const picked=new Set(enzymes.filter(item=>emphasized(item.element)));
  let svg,world,regular,base,selected;
  const mounted=new Map();
  function mount(item,parent) {
    const guide=item.element.querySelector('.caption-guide').cloneNode();
    const text=item.element.querySelector('text').cloneNode(true);
    guide.id='moving-'+guide.id;
    text.querySelector('textPath').setAttribute('href','#'+guide.id);
    if (item.element.classList.contains('selected')) {
      selected=svgNode('g');
      selected.setAttribute('class','selected');
      selected.style.transformOrigin=item.element.style.transformOrigin;
      parent.append(selected);
      parent=selected;
    }
    parent.append(guide,text);
    mounted.set(item,{guide,text});
  }
  function update({x,y,k},width,height,alpha,enzymeScale) {
    if (!svg) {
      if (!picked.size && !alpha) return;
      svg=svgNode('svg');
      svg.setAttribute('class','motion-captions');
      svg.setAttribute('aria-hidden','true');
      world=svgNode('g');
      regular=svgNode('g');
      const emphasis=svgNode('g');
      emphasis.setAttribute('class','emphasis');
      for (const item of picked) mount(item,emphasis);
      world.append(regular,emphasis);
      svg.append(world);
      canvas.after(svg);
    }
    if (alpha || mounted.size>picked.size) {
      for (const item of enzymes) {
        if (picked.has(item)) continue;
        const show=alpha && item.right*k+x>0 && item.left*k+x<width &&
          item.bottom*k+y>0 && item.top*k+y<height;
        const prior=mounted.get(item);
        if (show && !prior) mount(item,regular);
        if (!show && prior) {
          prior.guide.remove();
          prior.text.remove();
          mounted.delete(item);
        }
      }
    }
    // Search can emphasize dozens of text paths across the whole cell.
    // Reuse their rendered glyphs for small zoom changes in the overview.
    if (selected) selected.style.transform='scale('+enzymeScale+')';
    if (!alpha && picked.size && !selected) {
      if (!base || k<base.k*.57 || k>base.k*1.32) {
        if (!base) svg.classList.add('moving-matches');
        base={x,y,k:k*1.15};
        world.setAttribute('transform','translate('+x+' '+y+') scale('+base.k+')');
      }
      const ratio=k/base.k;
      svg.style.transform='translate3d('+(x-base.x*ratio)+'px,'+(y-base.y*ratio)+'px,0) scale('+ratio+')';
    } else {
      if (base) {
        svg.classList.remove('moving-matches');
        svg.style.removeProperty('transform');
      }
      base=null;
      regular.setAttribute('opacity',alpha);
      world.setAttribute('transform','translate('+x+' '+y+') scale('+k+')');
    }
  }
  return {update,remove:()=>svg?.remove()};
}

function lines(ctx,groups,cache,paths,{x,y,k},width,height,ink) {
  // Read the exact signed lane already chosen by Directions. Its halo is
  // continuous underneath the clipped shaft, just as it is in the SVG.
  ctx.save();
  ctx.globalAlpha=.63;
  ctx.strokeStyle=cache.selection;
  ctx.lineWidth=25*ink.symbolScale;
  for (const center of cache.centers) {
    if (!emphasized(center.group)) continue;
    center.path ??= new Path2D(center.d);
    ctx.stroke(center.path);
  }
  ctx.strokeStyle=cache.accent;
  for (const p of paths) {
    const alpha=cache.traces.get(p.halo);
    if (!alpha) continue;
    ctx.globalAlpha=alpha;
    ctx.lineWidth=(p.guide?25:18)*ink.symbolScale;
    ctx.setLineDash(p.guide?[14,8]:[]);
    ctx.stroke(p.path);
  }
  ctx.restore();
  const guide=ink.guideWeight;
  const guideDash=[4*guide,3*guide];
  const transportDash=[10*ink.symbolScale-ink.extra,6*ink.symbolScale+ink.extra];
  for (const p of paths) {
    if (p.left*k+x>width+20 || p.right*k+x< -20 || p.top*k+y>height+20 || p.bottom*k+y< -20) continue;
    const s=p.s;
    ctx.save();
    if (p.clip) ctx.clip(p.clip,'evenodd');
    ctx.lineWidth=p.guide ? guide : s.level===2 ? (s.paired?ink.paired:ink.principal)
      : s.level===0 ? ink.light : (s.paired || p.transport ? 6 : 7)*ink.overviewStroke;
    ctx.globalAlpha=groups.isOpen(p.group) ? 1 : s.detail ? ink.corridor : s.district ? ink.district : 1;
    ctx.strokeStyle=p.color;
    if (p.transport) {
      const adjusted=p.dashes?.(ink.level,k,ink.symbolScale,ink.extra);
      ctx.setLineDash(adjusted ? adjusted.array.split(' ').map(Number) : transportDash);
      ctx.lineDashOffset=adjusted ? adjusted.offset : -.5*ink.extra;
    } else if (p.guide) ctx.setLineDash(guideDash);
    ctx.stroke(p.path);
    if (p.arrow || p.guide) {
      ctx.translate(p.x,p.y);
      ctx.rotate(p.angle);
      // Same 12-unit viewBox and (11,6) ref point as the SVG markers.
      if (p.guide) ctx.scale(.5,.5);
      else {
        ctx.translate(ink.tip,0);
        ctx.scale(17/12*ink.arrowX,17/12*ink.arrowY);
      }
      ctx.translate(-11,-6);
      ctx.fillStyle=p.color;
      ctx.fill(cache.arrow);
    }
    ctx.restore();
  }
}

// Each entry marker sits at the first cubic's end, exactly like the
// corresponding SVG marker-mid. A departure uses that same knot as its tip.
function stem(d) {
  const [, , , , , ,hx,hy,x,y]=d.split(' ');
  return {path:new Path2D(d),x:+x,y:+y,angle:Math.atan2(y-hy,x-hx)};
}

function branchInk(ctx,cache,branches,{x,y,k},width,height,ink) {
  if (!ink.bands[0]) branches=cache.earlyBranches;
  if (!branches.length) return;
  ctx.save();
  ctx.font=cache.branchFont;
  ctx.letterSpacing='0px';
  function arrow(s) {
    ctx.stroke(s.path);
    ctx.save();
    ctx.translate(s.x,s.y);
    ctx.rotate(s.angle);
    ctx.scale(.5,.5);
    ctx.translate(-11,-6);
    ctx.fill(cache.arrow);
    ctx.restore();
  }
  for (const b of branches) {
    const marked=b.picked || b.endpoint;
    const alpha=marked ? 1 : ink.bands[b.band];
    if (!alpha) continue;
    const scale=b.selected ? ink.selectedScale : ink.annotationScale;
    if (b.level!==ink.level) {
      b.frame=b.project(ink.level);
      b.level=ink.level;
      b.near=stem(b.frame.near);
    }
    const f=b.frame,px=f.x*k+x,py=f.y*k+y;
    // A long name can enter the screen well before its branch attachment.
    // Include the measured label plus the full run of the curved stem.
    const reach=(b.width+70)*scale*k;
    if (px< -reach || px>width+reach || py< -95 || py>height+95) continue;
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.translate(f.x,f.y);
    ctx.scale(scale,scale);
    ctx.lineWidth=2.35;
    ctx.strokeStyle=ctx.fillStyle=cache.side;
    arrow(b.near);
    if (f.far) {
      const far=f.far(scale);
      ctx.save();
      ctx.clip(new Path2D(far.clip));
      arrow(stem(far.d));
      ctx.restore();
    }
    ctx.translate(f.dx,f.dy);
    ctx.strokeStyle=marked ? cache.accent : cache.halo;
    ctx.textAlign=b.alignment==='middle' ? 'center' : b.alignment;
    if (b.shape) {
      const r=b.shape;
      ctx.lineWidth=b.picked ? 3 : b.endpoint ? 2.4 : 1.4;
      ctx.fillStyle=b.fill;
      ctx.beginPath();
      ctx.roundRect(r.x,r.y,r.width,r.height,r.height/2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.lineWidth=3;
      ctx.strokeText(b.content,b.lx,b.ly);
    }
    ctx.fillStyle=cache.branchInk;
    ctx.fillText(b.content,b.lx,b.ly);
    ctx.restore();
  }
  ctx.restore();
}

function word(ctx,text,x,y) {
  ctx.strokeText(text,x,y);
  ctx.fillText(text,x,y);
}

function names(ctx,scene,cache,{x,y,k},width,height,m) {
  const layer=Number(m.location);
  // Scale the label with the map, exactly as SVG does. Variable system
  // fonts choose different optical sizes when shaped in screen pixels.
  const scale=m.symbolScale;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(k,k);
  ctx.strokeStyle=cache.halo;
  ctx.letterSpacing='0px';
  // Match the station SVG. WebKit disables automatic kerning in
  // geometricPrecision text, but keeps it in canvas text by default.
  ctx.fontKerning='none';
  for (const {el,node:n,title,dx,dy,detail,district,color,radius} of cache.marks) {
    const px=n.x*k+x,py=n.y*k+y;
    const current=el.classList.contains('tracker-position');
    const picked=emphasized(el), named=picked || current;
    const active=named || el.classList.contains('on-route');
    const opacity=active || el.classList.contains('revealed-family') ? 1 : detail ? m.corridor : district ? m.district : 1;
    const padX=Math.max(325,(n.captionEm[1]*19+Math.abs(dx)*n.labelOffsetFloor+5)*k);
    const padY=Math.max(55,(Math.abs(dy)*n.labelOffsetFloor+19)*k);
    if (opacity<=.025 || px< -padX || px>width+padX || py< -padY || py>height+padY) continue;
    if (active) {
      ctx.globalAlpha=named ? 1 : .55;
      ctx.lineWidth=2.5*scale;
      ctx.strokeStyle=cache.accent;
      ctx.beginPath();
      ctx.arc(n.x,n.y,(n.hub?m.hub+5:n.major?16:13)*scale,0,Math.PI*2);
      ctx.stroke();
      ctx.strokeStyle=cache.halo;
    }
    ctx.globalAlpha=opacity;
    ctx.lineWidth=2.3*scale;
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.arc(n.x,n.y,(n.hub?m.hub:picked?10.5:radius)*scale,0,Math.PI*2);
    ctx.fill();
    if (current) ctx.strokeStyle=cache.accent;
    ctx.stroke();
    if (current) ctx.strokeStyle=cache.halo;
    const alpha=n.major ? m.major : m.minor;
    if (!named && (!alpha || layer && title && +scene.heading(title,k,m.tier).opacity)) continue;
    const size=named ? Math.max(captionSize(n,k),(n.major?11:10.5)/k) : captionSize(n,k);
    const offset=Math.max(n.labelOffsetFloor,size);
    ctx.font=cache.font+' '+size+'px '+cache.family;
    ctx.textAlign=n.anchor==='middle'?'center':n.anchor;
    ctx.fillStyle=cache.ink;
    ctx.lineWidth=Math.max(3,.19*size);
    ctx.globalAlpha=active || layer && title ? 1 : opacity*alpha;
    word(ctx,k<.43 && n.shortLabel || n.label,n.x+dx*offset,n.y+dy*offset+.35*size);
  }
  ctx.restore();
  for (const {item,station,full,compact} of cache.visibleTitles) {
    const l=item.landmark;
    if (l.structure ? !+m.areas : station && (!layer || emphasized(station) || station.classList.contains('tracker-position'))) continue;
    const state=scene.heading(item,k,m.tier);
    const px=(l.x+(state.dx || 0))*k+x,py=l.y*k+y;
    if (px< -200 || px>width+200 || py< -40 || py>height+40) continue;
    const opacity=item.group.classList.contains('on-route') ? 1 :
      state.opacity*(l.structure ? m.areas : station ? 1 : +(1-m.enzyme).toFixed(3));
    if (!opacity) continue;
    const t=state.short?compact:full;
    ctx.font=t.font;
    ctx.textAlign=t.align==='middle'?'center':t.align;
    ctx.letterSpacing=t.spacing;
    ctx.lineWidth=t.weight;
    ctx.fillStyle=t.ink;
    ctx.strokeStyle=t.halo;
    ctx.globalAlpha=opacity;
    ctx.save();
    ctx.translate(px,py);
    const factor=state.size*(l.structure ? m.areaSize : station ? m.stationSize : 1);
    if (factor!==1) ctx.scale(factor,factor);
    for (const line of t.lines) {
      // SVG and Canvas can disagree about tracking at small optical sizes.
      // Fit each cached line to the measured SVG width around its anchor.
      line.fit??=line.width/ctx.measureText(line.text).width || 1;
      ctx.save();
      ctx.translate(line.x,line.y);
      ctx.scale(line.fit,1);
      word(ctx,line.text,0,0);
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.globalAlpha=1;
}

export function motionLayer(map,scene) {
  let cache,theme,canvas,ctx,captions;
  function prepareFrame() {
    const current=document.documentElement.dataset.theme;
    if (!cache || current!==theme) {
      cache=prepare(map,scene);
      theme=current;
    }
  }
  function draw(view,{width,height}) {
    if (!canvas) {
      canvas=document.createElement('canvas');
      canvas.className='map-motion';
      canvas.setAttribute('aria-hidden','true');
      canvas.hidden=true;
      map.parentElement.after(canvas);
      ctx=canvas.getContext('2d',{alpha:false});
    }
    if (!ctx || ctx.isContextLost?.() || !width || !height) return false;
    prepareFrame();
    if (canvas.hidden) {
      readSelection(map,scene,cache);
      captions=captionOverlay(canvas,scene.enzymes);
    }
    // A single bounded backing store, even on a high-density external display.
    const ratio=Math.min(devicePixelRatio,Math.sqrt(9000000/(width*height)));
    const w=Math.max(1,Math.floor(width*ratio)),h=Math.max(1,Math.floor(height*ratio));
    const sx=w/width,sy=h/height;
    if (canvas.width!==w || canvas.height!==h) {
      canvas.width=w;
      canvas.height=h;
    }
    const {x,y,k}=view,ink=scene.metrics(k);
    const paths=compile(scene,cache,ink.level,ink.tier,scene.groups.hasExceptions(ink.tier));
    ctx.resetTransform();
    ctx.fillStyle=cache.background;
    ctx.fillRect(0,0,w,h);
    ctx.setTransform(sx*k,0,0,sy*k,x*sx,y*sy);
    ctx.lineCap='round';
    ctx.lineJoin='round';
    for (const g of cache.ground) {
      ctx.fillStyle=g.color;
      ctx.fill(g.path,'evenodd');
      if (g.stroke!=='none') {
        ctx.lineWidth=(ink.minor && g.detailed?2.5:g.width)/k;
        ctx.strokeStyle=g.stroke;
        ctx.stroke(g.path);
      }
    }
    lines(ctx,scene.groups,cache,paths,view,width,height,ink);
    branchInk(ctx,cache,scene.branches,view,width,height,ink);
    ctx.setTransform(sx,0,0,sy,0,0);
    names(ctx,scene,cache,view,width,height,ink);
    captions.update(view,width,height,+ink.enzyme.toFixed(3),ink.enzymeScale);
    canvas.hidden=false;
    return true;
  }
  return {
    draw,
    hide() {
      captions?.remove();
      captions=undefined;
      if (canvas) canvas.hidden=true;
    },
    destroy() { captions?.remove(); canvas?.remove(); },
    resetFamilies() { cache?.early.clear(); },
    warm(level,tier) { prepareFrame(); compile(scene,cache,level,tier); },
  };
}
