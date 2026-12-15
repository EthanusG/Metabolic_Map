import { crossingCuts } from './road-crossings.mjs';
import { chemicals, pool, reactions, routes, compartments, mappedTerms } from './chemistry.mjs';
import { minorMetaboliteFontSize, minorMetaboliteScreenSize } from './hepatocyte-labels.mjs';
let nodes, streets, landmarks, contours, annotations, geography;
let labelLevels = [];
let detailZoom;
let overviewLanes = [];
let laneLevel;
let crossingsByLevel;
let viewportItems = [];
let plateLayers;

const namespace = 'http://www.w3.org/2000/svg';
const carrierFamilies = [
  ['Adenine nucleotides',['atp','adp','amp']],
  ['Guanine nucleotides',['gtp','gdp']],
  ['NAD',['nad','nadh']],
  ['NADP',['nadp','nadph']],
];
const carrier = new Set(carrierFamilies.flatMap(([,ids])=>ids));
const mod = (v, min, max) => Math.max(min, Math.min(max, v));
const annotationMaxScale = 14/12;
const referenceMarkZoom = .375;
const laneZoomLevels = [.10,.13,.18,.24,.30,.34,referenceMarkZoom];
const secondaryPathwayFadeWidth = .055;
export const plateMinZoom = .0975;
const plateLocationFadeEnd = .125;
export const searchable = [];

function svg(tag, attributes = {}, parent) {
  const el = document.createElementNS(namespace, tag);
  for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
  if (parent) parent.append(el);
  return el;
}

function label(parent, content, x, y, style, anchor = 'middle', lineHeight) {
  const el = svg('text', {x, y, class:style, 'text-anchor':anchor}, parent);
  for (const [i, line] of content.split('|').entries()) {
    const position = lineHeight ? { x, y:y+i*lineHeight } : { x, dy:i ? '1.15em' : 0 };
    svg('tspan', position, el).textContent = line;
  }
  return el;
}

function register(el, id, type, name, point, extra = {}) {
  el.dataset.entity = id;
  el.classList.add('entity');
  el.setAttribute('role','button');
  el.setAttribute('aria-label', name);
  const record = { el, id, type, name, point, ...extra };
  searchable.push(record);
  return record;
}

const markers = ['cat','ana','shared','transport','secondary','working'];
const primary = { cat:'cat', ana:'ana', shared:'shared', transport:'transport' };

function paintDefs(map) {
  const defs = svg('defs', {}, map);
  for (const tone of markers) {
    const marker = svg('marker', {
      id:'arrow-' + tone, viewBox:'0 0 12 12', refX:11, refY:6,
      markerUnits:'userSpaceOnUse', markerWidth:tone === 'secondary' ? 7 : 20,
      markerHeight:tone === 'secondary' ? 6 : 17, orient:'auto',
    }, defs);
    svg('path', { d:'M 1 0.5 Q 0 0 0 1.4 L 0 10.6 Q 0 12 1 11.5 L 11 6.6 Q 12 6 11 5.4 Z', class:'arrow ' + tone }, marker);
  }
  const matrix = svg('linearGradient', { id:'matrix-tint', x1:'0%', y1:'0%', x2:'90%', y2:'100%' }, defs);
  svg('stop', { offset:'0%', class:'matrix-start' }, matrix);
  svg('stop', { offset:'100%', class:'matrix-end' }, matrix);
  const pattern = svg('pattern',{id:'cell-texture',width:37,height:37,patternUnits:'userSpaceOnUse'},defs);
  svg('circle',{cx:1,cy:1,r:1.1,class:'cell-dot'},pattern);
}

function drawGeography(parent) {
  const base = svg('g', {class:'geography'}, parent);
  const plate = Boolean(geography.plateScale);
  const textureSize=plate || parent.closest('.has-regional-detail') ? 32000 : 14000;
  const texture=svg('rect',{x:-6000,y:-6000,width:textureSize,height:textureSize,fill:'url(#cell-texture)'},base);
  for (const {d,kind,compartment} of contours) {
    const outline=svg('path',{d,class:kind},base);
    if (plate && compartment) outline.dataset.compartment=compartment;
    if (plate && compartment==='cell') base.append(texture);
  }
  const guideLayer=plate?svg('g',{},base):base;
  for (const [index,guide] of (geography.guides || []).entries()) {
    // Cycle continuation, not a chemical step or an exchange.
    svg('path',{d:guide.d,class:'branch-shaft','stroke-dasharray':'10 6','marker-end':'url(#arrow-secondary)'},guideLayer);
    svg('path',{d:guide.d,class:'route-guide route-glow','data-route-guide':index},guideLayer);
  }
  const pathwayLayer=plate?svg('g',{class:'geography'},parent):base;
  const locationLayer = plate ? svg('g',{class:'geography'}) : null;
  for (const landmark of landmarks) {
    const { text, x, y, kind, curve, route, line, leader } = landmark;
    const aliases=[text.replaceAll('|',' '),landmark.aliases,routes[route]?.aliases].filter(Boolean).join(' ');
    const layer = route || !locationLayer ? pathwayLayer : locationLayer;
    const group = svg('g',{class:'landmark '+(route?'pathway-title':kind)},layer);
    if (leader) svg('path',{d:leader,class:'location-leader'},group);
    if (line || curve) {
      const id=route?'pathway-label-'+route:'membrane-label-'+text.split(' ')[0].toLowerCase();
      const guide=svg('path',{d:line || curve.d,class:'caption-guide',id},group);
      if (curve) guide.setAttribute('d',lane(guide,guide.getTotalLength(),...curve.trim,curve.offset,curve.reverse));
      const caption=svg('text',{class:'landmark-label','text-anchor':'middle'},group);
      svg('textPath',{href:'#'+id,startOffset:'50%'},caption).textContent=text;
      if (route) {
        const point=guide.getPointAtLength(guide.getTotalLength()/2);
        caption.classList.add('curved-pathway-label');
        label(group,text,point.x,point.y,'landmark-label straight-pathway-label');
        register(group,'pathway:'+route,'pathway',routes[route].name,[point.x,point.y],{route,aliases});
      }
    } else {
      // Lay out plate headings in screen units. Explicit baselines keep
      // WebKit from resolving a relative tspan offset at the wrong zoom.
      const fixedSize = plate && !kind.includes('ims-region');
      const heading = fixedSize ? svg('g',{transform:'translate('+x+' '+y+')'},group) : group;
      const textNode = fixedSize
        ? label(heading,text,0,0,'landmark-label plate-heading','middle',route ? 11.5 : 13.8)
        : label(heading,text,x,y,'landmark-label');
      if (fixedSize) labelLevels.push({group,landmark,textNode});
      if (route) register(group,'pathway:'+route,'pathway',routes[route].name,[x,y],{route,aliases});
    }
  }
  // The route catalog also powers Directions, search and history for routes
  // whose names are not printed on the map.
  const labeled = new Set(landmarks.map(landmark=>landmark.route));
  for (const [route, entry] of Object.entries(routes)) {
    if (labeled.has(route)) continue;
    const first=streets[Object.keys(entry.steps)[0]];
    const a=nodes[entry.from] || nodes[first?.from] || nodes[first?.to] || nodes[first?.extra?.[0]?.to] || nodes[entry.to], b=nodes[entry.to] || a;
    if (!a) continue;
    searchable.push({id:'pathway:'+route,type:'pathway',name:entry.name,aliases:entry.aliases,route,point:[(a.x+b.x)/2,(a.y+b.y)/2]});
  }
  return {guideLayer,pathwayLayer,locationLayer};
}

function frame(path, length, distance) {
  const at = path.getPointAtLength(mod(distance,0,length));
  const a = path.getPointAtLength(mod(distance - 1,0,length));
  const b = path.getPointAtLength(mod(distance + 1,0,length));
  const tangentLength = Math.hypot(b.x-a.x,b.y-a.y) || 1;
  const ux = (b.x-a.x)/tangentLength, uy = (b.y-a.y)/tangentLength;
  return {
    x:at.x, y:at.y, ux, uy,
    point(along = 0, away = 0) {
      return [at.x + ux * along - uy * away, at.y + uy * along + ux * away];
    },
  };
}

const pointString = coords => coords.map(x=>x.toFixed(2)).join(' ');

function straightDirection(start,first,second,end) {
  for (const axis of [0,1]) {
    const across=1-axis;
    if (start[across]!==first[across] || start[across]!==second[across] || start[across]!==end[across]) continue;
    const sign=Math.sign(end[axis]-start[axis]);
    if (sign && sign*(first[axis]-start[axis])>=0 && sign*(second[axis]-first[axis])>=0 &&
        sign*(end[axis]-second[axis])>=0) return sign*(axis+1);
  }
  return 0;
}

// Offset authored curves to make independent directional lanes. Hermite interpolation
// reconstructs a smooth vector from the positions and tangents of the source curve.
function lane(path, length, start, end, offset, reverse = false, sampleSpacing = 13, points, compact = false) {
  const startAt = reverse ? length - end : start;
  const endAt = reverse ? start : length - end;
  const segments = Math.max(1,Math.ceil(Math.abs(endAt-startAt)/sampleSpacing));
  const step = (endAt-startAt)/segments;
  let previous = frame(path,length,startAt);
  let point = previous.point(0,offset);
  points?.push(point);
  let result = 'M ' + pointString(point);
  let pen=compact?point.map(n=>n.toFixed(2)):null, straight=0;
  for (let i=1;i<=segments;i++) {
    const next = frame(path,length,startAt + i*step);
    const control1=previous.point(step/3,offset), control2=next.point(-step/3,offset);
    const end=next.point(0,offset);
    if (points) points.push(point.map((n,j)=>(n+3*control1[j]+3*control2[j]+end[j])/8),end);
    if (compact) {
      const [first,second,tip]=[control1,control2,end].map(pair=>pair.map(n=>n.toFixed(2)));
      const direction=straightDirection(pen,first,second,tip);
      // Merge monotone straight segments at the stored SVG precision. The
      // crossing calculation still uses the original samples.
      if (straight && direction!==straight) result+=' L '+pen.join(' ');
      if (!direction) result+=' C '+[...first,...second,...tip].join(' ');
      straight=direction;
      pen=tip;
    } else result += ' C ' + [control1,control2,end].map(pointString).join(' ');
    point=end;
    previous = next;
  }
  if (straight) result+=' L '+pen.join(' ');
  return result;
}

// Cache the wider separation and longer endpoint clearances needed when the
// symbols hold their size. The authored centerlines stay fixed.
function cacheOverviewLane(paths, source, length, start, end, offset, reverse, original, crossing) {
  const curves=laneZoomLevels.slice(0,-1).map(zoom=>{
    const scale=referenceMarkZoom/zoom;
    const maxTrim=length*.39;
    const separation=Math.sign(offset)*Math.min(Math.abs(offset)*scale,22);
    const points=[];
    const d=lane(source,length,Math.min(start*scale,maxTrim),Math.min(end*scale,maxTrim),
      separation,reverse,13*scale,points,true);
    return {d,points};
  });
  overviewLanes.push({index:overviewLanes.length,paths,curves:[...curves,original],reverse,...crossing});
}

function crossingClips(level) {
  if (crossingsByLevel[level]) return crossingsByLevel[level];
  const zoom=laneZoomLevels[level];
  const scale=Math.max(1,.195/zoom);
  const cuts=crossingCuts(overviewLanes.map(road=>{
    const {points}=road.curves[level];
    const length=points.slice(1).reduce((sum,[x,y],i)=>
      sum+Math.hypot(x-points[i][0],y-points[i][1]),0);
    return {...road,points,length,arrowClearance:road.arrow ? 14*referenceMarkZoom/zoom : 0};
  }),scale);
  const [left,top,right,bottom]=geography.extent;
  // Keep the clip close to its shaft. The padding covers the Bézier control
  // hull, the scaled stroke and its arrowhead at every lane level.
  const padding=24+40*referenceMarkZoom/zoom;
  return crossingsByLevel[level]=cuts.map((cut,index)=>{
    if (!cut) return '';
    let x1=Infinity, x2=-Infinity, y1=Infinity, y2=-Infinity;
    for (const [x,y] of overviewLanes[index].curves[level].points) {
      x1=Math.min(x1,x); x2=Math.max(x2,x);
      y1=Math.min(y1,y); y2=Math.max(y2,y);
    }
    const l=Math.max(left-100,x1-padding), r=Math.min(right+100,x2+padding);
    const t=Math.max(top-100,y1-padding), b=Math.min(bottom+100,y2+padding);
    return 'M '+l+' '+t+' H '+r+' V '+b+' H '+l+' Z '+cut;
  });
}

const zoomLaneLevel=k=>Math.max(0,laneZoomLevels.findLastIndex(zoom=>k>=zoom));

function updateLanes(lanes,level) {
  const cuts=crossingClips(level);
  for (const road of lanes) {
    if (road.level===level) continue;
    road.level=level;
    for (const path of road.paths) path.setAttribute('d',road.curves[level].d);
    const cut=cuts[road.index];
    if (cut) {
      if (!road.clip) {
        const id='road-crossing-'+road.index;
        const clip=svg('clipPath',{id},plateLayers.crossings);
        road.clip=svg('path',{'clip-rule':'evenodd'},clip);
      }
      road.clip.setAttribute('d',cut);
      if (!road.clipped) for (const path of road.paths) path.setAttribute('clip-path','url(#road-crossing-'+road.index+')');
    } else if (road.clipped) {
      for (const path of road.paths) path.removeAttribute('clip-path');
    }
    road.clipped=Boolean(cut);
  }
}

function warmOverviewCrossings() {
  if (typeof requestIdleCallback!=='function') return;
  const cache=crossingsByLevel;
  let level=1;
  function warm(deadline) {
    if (cache!==crossingsByLevel || deadline.timeRemaining()<12) return;
    crossingClips(level++);
    if (level<=3) requestIdleCallback(warm);
  }
  requestIdleCallback(warm);
}

// The caption traces an offset section of its own reaction. Reverse only
// the lettering baseline when the segment would be read upside down.
function reactionCaption(parent, id, content, spine, [fraction, offset]) {
  const {source,length} = spine;
  const group = svg('g',{class:'enzyme-caption'},parent);
  const text = svg('text',{class:'enzyme-label','text-anchor':'middle'},group);
  text.textContent = content;
  const width = text.getComputedTextLength();
  const maxHalf = length/2-2;
  let half = Math.min(maxHalf,width*.55+7);
  function segment() {
    const center = mod(length*fraction,half,length-half);
    const start = center-half, end = length-center-half;
    const a = frame(source,length,start), b = frame(source,length,length-end);
    const dx=b.x-a.x, dy=b.y-a.y;
    const reverse = Math.abs(dx)<Math.abs(dy)*.12 ? dy>0 : dx<0;
    return {center, start, end, reverse};
  }
  let layout = segment();
  const baseline = ({start,end,reverse})=>lane(source,length,start,end,offset+(reverse?-4:4),reverse);
  const guideId = 'caption-path-'+id;
  const guide = svg('path',{id:guideId,d:baseline(layout),class:'caption-guide'},group);
  const fittedLength = guide.getTotalLength();
  if (fittedLength<width+10 && half<maxHalf) {
    half=Math.min(maxHalf,half*(width+10)/fittedLength);
    layout=segment();
    guide.setAttribute('d',baseline(layout));
  }
  const {center,start,end,reverse}=layout;
  const target = svg('path',{d:lane(source,length,start,end,offset,reverse),class:'caption-hit'},group);
  group.insertBefore(target,text);
  text.textContent='';
  svg('textPath',{href:'#'+guideId,startOffset:'50%'},text).textContent=content;
  return { group, point:frame(source,length,center).point(0,offset) };
}

// A rotated quarter ellipse starts tangent to the forward lane. Trim the
// label end against its measured bounds so adjacent names stay clear.
function branchArc(site, x, y, bounds, sign) {
  const tx = site.ux*sign, ty = site.uy*sign;
  const along = x*tx+y*ty;
  const normal = y*tx-x*ty;
  const point = angle => [
    along*Math.sin(angle)*tx-normal*(1-Math.cos(angle))*ty,
    along*Math.sin(angle)*ty+normal*(1-Math.cos(angle))*tx,
  ];
  let from = 0, to = Math.PI/2;
  for (let i=0;i<12;i++) {
    const middle=(from+to)/2, [px,py]=point(middle);
    if (px>=bounds.x-4 && px<=bounds.x+bounds.width+4 &&
        py>=bounds.y-4 && py<=bounds.y+bounds.height+4) to=middle;
    else from=middle;
  }
  const end = point(from);
  const rotation = Math.atan2(ty,tx)*180/Math.PI;
  const outwardSweep = Number(along*normal>0);
  const arc = ' A '+[Math.abs(along),Math.abs(normal),rotation,0,sign>0?outwardSweep:1-outwardSweep].join(' ');
  return sign>0 ? 'M 0 0'+arc+' '+pointString(end)
    : 'M '+pointString(end)+arc+' 0 0';
}

function branch(group, species, n, site, offset, [x,y,,alignment], index, rId, bound = false) {
  const badge = bound || carrier.has(species.chemical);
  const plate = Boolean(geography.plateScale);
  const content = (Math.abs(n) === 1 ? '' : Math.abs(n) + '× ') + (species.mapName || species.name);
  const origin = site.point(0,offset);
  const dx=x-origin[0], dy=y-origin[1];
  // Limit the run along the lane so the arc rounds outward before the
  // thickness of the main shaft can swallow its visible part.
  const along = mod((dx*site.ux+dy*site.uy)*Math.sign(n),12,24)*Math.sign(n);
  const offsetFromLane = -dx*site.uy+dy*site.ux;
  const normal = mod(Math.abs(offsetFromLane),34,44)*(Math.sign(offsetFromLane) || 1);
  const lx=along*site.ux-normal*site.uy, ly=along*site.uy+normal*site.ux;
  const part=svg('g',{class:'local-annotation ' + (badge?'carrier tone-'+species.color:'small-molecule'),
    transform:'translate('+pointString(origin)+')'},group);
  // Scaling about the attachment contracts the entire annotation together.
  const detail=svg('g',{class:'branch-detail'},part);
  const text = label(detail,content,lx,ly+(plate?6:4),'branch-label',alignment);
  const textBounds = text.getBBox();
  const width = Math.max(24,textBounds.width+10);
  const labelCenter = textBounds.x+textBounds.width/2;
  const height = plate ? Math.max(20,textBounds.height+4) : 20;
  const top = plate ? textBounds.y+(textBounds.height-height)/2 : ly-10;
  const shapeBounds = {x:labelCenter-width/2,y:top,width,height};
  const shape = svg('rect',{...shapeBounds,rx:badge?height/2:5,
    class:badge?'carrier-shape':'branch-hit'},detail);
  const d = branchArc(site,lx,ly,badge?shapeBounds:textBounds,Math.sign(n));
  const shaft = svg('path',{d,class:'branch-shaft',...(n>0?{'marker-end':'url(#arrow-secondary)'}:{})},detail);
  detail.insertBefore(shaft,text);
  detail.insertBefore(shape,text);
  const metadata=bound?{color:species.color}:{pool:species.id};
  register(part,(bound?'bound:':'local:')+rId+':'+index,bound?'cofactor':'local',
    species.name,[origin[0]+labelCenter,origin[1]+ly],{
      ...metadata,reaction:rId,n,aliases:species.aliases,location:species.location,
    });
  if (bound) part.setAttribute('aria-label',species.name+' · Enzyme-bound cofactor');
}

function regionalPlacement(spine, amount, index, count, side, custom) {
  if (custom) {
    const [at, normal, along] = custom;
    const site = frame(spine.source,spine.length,spine.length*at);
    return [...site.point(along ?? Math.sign(amount)*23,normal),at,'middle'];
  }
  const columns = spine.length < 325 && count > 3 ? Math.ceil(count/2) : count;
  const at = columns === 1 ? .54 : .18 + .65 * (index % columns)/(columns-1);
  const site = frame(spine.source,spine.length,spine.length*at);
  return [...site.point(Math.sign(amount)*21,40*side*(index<columns?1:-1)),at,'middle'];
}

function drawRegionalRegulation(group, source, length, placement, reaction, mapText) {
  const effects = reaction.regulation.map(({effect,regulator})=>[
    effect.startsWith('Activation')?'↑':effect.startsWith('Inhibition')?'↓':'·',regulator,
  ]);
  const counts = effects.reduce((result,[sign])=>({...result,[sign]:(result[sign] || 0)+1}),{});
  const [at,normal] = placement;
  const [x,y] = frame(source,length,length*at).point(0,normal);
  const caption=mapText || Object.entries(counts).map(([sign,n])=>sign+n).join('  ');
  const text = label(group,caption,x,y,'regional-regulation');
  const title = svg('title',{},text);
  title.textContent=effects.map(effect=>effect.join(' ')).join(' · ');
}

const compactCaptions = {
  pgi:'G6P isomerase', tpi:'Triose-P isomerase', pgm:'PG mutase',
  rpi:'Ribose-P isomerase', alt:'Alanine transaminase', mpc:'MPC',
};

function drawReactions(parent) {
  const all = svg('g',{class:'reaction-layer'},parent);
  const highlights = svg('g',{class:'route-highlight-layer','aria-hidden':'true'},all);
  const roads = svg('g',{},all);
  const local = svg('g',{},all);
  const names = svg('g',{class:'enzyme-caption-layer'},all);
  for (const [order,[id,s]] of Object.entries(streets).entries()) {
    if (s.representedBy) continue;
    const firstLane=overviewLanes.length;
    const r = reactions[id], reversible = r.direction === '⇌';
    const group = svg('g',{class:'road'+(reversible?' reversible':'')+(s.detail?' corridor-detail':'')+(r.uncertain && !geography.plateScale?' working-model':'')},roads);
    const routeHalo = svg('g',{class:'route-halo','data-reaction':id},highlights);
    const lanes = svg('g',{},group);
    const parts = [s,...(s.extra || [])];
    // Small gaps distinguish authored lane overpasses from junctions.
    const reverseLayer = svg('g',{},lanes);
    const gaps=s.bridgeGaps || [];
    if (!geography.plateScale && gaps.length) {
      const maskId = 'bridge-gaps-'+id;
      const mask = svg('mask',{id:maskId,maskUnits:'userSpaceOnUse',x:-20000,y:-20000,width:40000,height:40000},group);
      svg('rect',{x:-20000,y:-20000,width:40000,height:40000,fill:'white'},mask);
      for (const [cx,cy] of gaps) svg('circle',{cx,cy,r:24,fill:'black',class:'regional-bridge-gap'},mask);
      lanes.setAttribute('mask','url(#'+maskId+')');
      routeHalo.setAttribute('mask','url(#'+maskId+')');
    }
    if (s.crossings) {
      const maskId = 'lane-gaps-'+id;
      const mask = svg('mask',{id:maskId,maskContentUnits:'userSpaceOnUse'},group);
      svg('rect',{x:-5000,y:-5000,width:16000,height:15000,fill:'white'},mask);
      for (const [cx,cy] of s.crossings) svg('circle',{cx,cy,r:10,fill:'black'},mask);
      reverseLayer.setAttribute('mask','url(#'+maskId+')');
    }
    let site, spine, captionSpine;
    const spines=[];
    const core = new Set();
    for (const [i, part] of parts.entries()) {
      if (part.from) core.add(part.from);
      if (part.to) core.add(part.to);
      const source = svg('path',{d:part.d,class:'source-curve'},group);
      const length = source.getTotalLength();
      const gap = reversible ? (s.forwardInside?-1:1)*(r.tone === 'transport' ? 4.3 : 6.5) : 0;
      const start = part.from ? 13 : 0, end = part.to ? 14 : 0;
      if (!i) {
        site = frame(source,length,length * (s.at ?? .52));
        spine = { source,length,gap };
      }
      spines.push({source,length,gap});
      if (i === (s.captionBranch ?? 0)) captionSpine = { source,length };
      const points=geography.plateScale ? [] : undefined;
      const forward = lane(source,length,start,end,-gap,false,13,points);
      const tone = primary[r.tone];
      svg('path',{d:part.d,class:'route-glow route-center'},routeHalo);
      const forwardHalo=svg('path',{d:forward,class:'route-glow route-forward','data-route-part':'forward:'+i},routeHalo);
      svg('path',{d:part.d,class:'reaction-hit'},group);
      const marker=s.annotationLayout && r.uncertain?'working':tone;
      const forwardShaft=svg('path',{d:forward,class:'shaft ' + tone, ...(part.to || part.toLocal ? {'marker-end':'url(#arrow-'+marker+')'} : {})},lanes);
      if (points) cacheOverviewLane([forwardShaft,forwardHalo],source,length,start,end,-gap,false,
        {d:forward,points},{id,gaps,part:i,order:2*order+1,startPool:part.from,endPool:part.to,arrow:part.to || part.toLocal});
      if (reversible) {
        const backTone = r.reverse || tone;
        const reversePoints=points ? [] : undefined;
        const reverse=lane(source,length,start,end,gap,true,13,reversePoints);
        const reverseHalo=svg('path',{d:reverse,class:'route-glow route-reverse','data-route-part':'reverse:'+i},routeHalo);
        const reverseShaft=svg('path',{d:reverse,class:'shaft reverse ' + backTone,
          ...(!part.from ? {} : {'marker-end':'url(#arrow-'+backTone+')'})},reverseLayer);
        if (reversePoints) cacheOverviewLane([reverseShaft,reverseHalo],source,length,start,end,gap,true,
          {d:reverse,points:reversePoints},{id,gaps,part:i,order:2*order,startPool:part.to,endPool:part.from,arrow:part.from});
      }
    }
    for (const [cx,cy] of s.ports || []) {
      svg('circle',{cx,cy,r:10,class:'regional-port'},group);
    }
    if (s.captionPath) {
      const source = svg('path',{d:s.captionPath,class:'source-curve'},group);
      captionSpine = {source,length:source.getTotalLength()};
    }
    const localGroup = svg('g',{class:'reaction-annotations'},local);
    const record = register(group,'reaction:'+id,'reaction',r.name,[site.x,site.y],{
      reaction:id, core:[...core].map(key=>nodes[key]?.pool || key), aliases:[r.short,r.aliases,r.ec,r.cofactors?.join(' '),...r.regulation.map(entry=>entry.effect+' '+entry.mechanism+' '+entry.regulator)].filter(Boolean).join(' '),
      location:compartments[r.location], halo:routeHalo, localGroup,
      overview:geography.plateScale?overviewLanes.slice(firstLane):null,
    });
    const caption = reactionCaption(names,id,s.captionText || compactCaptions[id] || r.short,captionSpine,s.caption);
    register(caption.group,'enzyme:'+id,'enzyme',r.name,caption.point,{
      reaction:id, location:record.location, aliases:record.aliases,
    });
    const partsOnMap = annotations[id] || {};
    const corePools = new Set(record.core);
    const total = Object.keys(mappedTerms(r)).filter(key=>!corePools.has(key)).length+(r.boundStates?.length || 0);
    const placementFor = (key,n)=>partsOnMap[key] || (s.annotationLayout
      ? regionalPlacement(spine,n,localGroup.children.length,total,s.annotationLayout.side,s.annotationLayout[key])
      : defaultPlacement(spine,n,localGroup.children.length));
    for (const [species,n] of Object.entries(mappedTerms(r))) {
      if (corePools.has(species)) continue;
      const compound=pool(species);
      const key=compound.compartment===r.location?compound.chemical:species;
      const placement=placementFor(key,Number(n));
      const attachment=spines[placement[4] ?? 0];
      const stem=frame(attachment.source,attachment.length,attachment.length*placement[2]);
      const name=s.names?.[key] || s.annotationLayout?.names?.[key];
      branch(localGroup,name?{...compound,mapName:name}:compound,n,stem,-attachment.gap,placement,key,id);
    }
    for (const state of r.boundStates || []) {
      const placement=placementFor(state.id,state.n);
      const attachment=spines[placement[4] ?? 0];
      const stem=frame(attachment.source,attachment.length,attachment.length*placement[2]);
      branch(localGroup,{...state,color:state.id,location:record.location},state.n,stem,-attachment.gap,placement,state.id,id,true);
    }
    for (const alias of s.represents || []) {
      const variant=reactions[alias];
      searchable.push({id:'reaction:'+alias,type:'reaction',name:variant.name,reaction:alias,
        point:record.point,core:record.core,location:compartments[variant.location],
        aliases:[variant.short,variant.aliases,variant.ec,alias].filter(Boolean).join(' ')});
    }
    if (s.annotationLayout && r.regulation.length) {
      const regulation = s.annotationLayout.regulation || [.64,64*Math.sign(s.caption[1])];
      drawRegionalRegulation(caption.group,captionSpine.source,captionSpine.length,regulation,r,s.annotationLayout.regulator);
      caption.group.setAttribute('aria-label',r.name+' · '+r.regulation.length+' regulatory annotations');
    }
  }
  return {roads,highlights,local,names};
}

function drawNodes(parent) {
  const layer = svg('g',{class:'node-layer'},parent);
  const overviewStations = new Set(Object.values(streets)
    .filter(street=>!street.detail)
    .flatMap(street=>[street,...(street.extra || [])].flatMap(part=>[part.from,part.to])));
  for (const [id,n] of Object.entries(nodes)) {
    const p = pool(n.pool || id);
    const className = 'metabolite tone-'+p.color+(n.major?' major':'')+
      (overviewStations.has(id)?'':' corridor-detail');
    const g = svg('g',{class:className,transform:'translate('+n.x+' '+n.y+')',tabindex:0},layer);
    const caption = n.label || p.name;
    svg('circle',{r:19,class:'node-hit'},g);
    svg('circle',{r:n.major?16:13,class:'node-halo'},g);
    svg('circle',{r:n.major?9.2:7.2,class:'node-dot'},g);
    label(g,caption,n.dx,n.dy,'node-name',n.anchor);
    if (n.overviewLabel) {
      const text=label(g,n.overviewLabel,0,0,'regional-node-overview',n.anchor);
      text.style.setProperty('--regional-label-x',n.anchor==='middle'?0:6*Math.sign(n.dx));
      text.style.setProperty('--regional-label-y',n.dy<-12?-7:n.dy>12?14:4);
    }
    register(g,'node:'+id,'node',p.name,[n.x,n.y],{pool:n.pool || id,location:p.location,aliases:geography.plateScale?[p.aliases,caption.replaceAll('|',' '),p.id].join(' '):p.aliases});
  }
  return layer;
}

function defaultPlacement(spine, amount, index) {
  const sign=amount<0?-1:1;
  const at=.34+((index%5)*.08);
  const site=frame(spine.source,spine.length,spine.length*at);
  const normal=(-1)**index*(41+Math.floor(index/2)*14);
  return [...site.point(sign*35,normal),at,'middle'];
}

function measureViewportItems(world) {
  // Measure the largest labels and branch scale used in the close view.
  // The margin also covers visual extents getBBox omits, like strokes and markers.
  world.classList.add('measure-viewport');
  const items=[];
  function add(element, halo, point, branchOverhang=0, overview) {
    const box=element.getBBox();
    if (!box.width && !box.height) return;
    const [x,y]=point || [0,0];
    const margin=32;
    items.push({element,halo,left:x+box.x-margin,top:y+box.y-margin,
      right:x+box.x+box.width+margin,bottom:y+box.y+box.height+margin,point,branchOverhang,overview,outside:false});
  }
  for (const {el,type,point,halo,localGroup,overview} of searchable) {
    if (!el) continue;
    if (type==='node') add(el,null,point);
    if (type==='enzyme') add(el);
    if (type==='reaction') {
      add(el,halo,null,0,overview);
      if (localGroup.childElementCount) {
        let overhang=0;
        for (const branch of localGroup.children) {
          const {x,y,width,height}=branch.getBBox();
          overhang=Math.max(overhang,Math.abs(x),Math.abs(y),Math.abs(x+width),Math.abs(y+height));
        }
        add(localGroup,null,null,overhang);
      }
    }
  }
  world.classList.remove('measure-viewport');
  for (const item of items) {
    // Keep the original paint order as detached shapes reenter the viewport.
    // The metabolite group itself stays mounted as a keyboard target.
    if (item.point) continue;
    item.slots=(item.halo?[item.element,item.halo]:[item.element]).map(element=>{
      const anchor=document.createComment('');
      element.after(anchor);
      return {element,anchor};
    });
  }
  return items;
}

export function renderViewport({x,y,k},{width,height}) {
  if (!viewportItems.length || !width || !height) return;
  // Keep a band outside the SVG viewport, including the areas under the glass
  // panels. Details are ready before they can enter the visible map.
  const overflow=72;
  const left=(-x-overflow)/k, top=(-y-overflow)/k;
  const right=(width-x+overflow)/k, bottom=(height-y+overflow)/k;
  // At wider zooms, symbols and selected labels can extend farther from
  // their anchors. This scale conservatively bounds both the largest node
  // label and the branch scale measured above.
  const expansion=Math.max(0,referenceMarkZoom/k-1);
  const keepLaneLevel=laneLevel===zoomLaneLevel(k);
  for (const item of viewportItems) {
    let horizontal=item.branchOverhang, vertical=item.branchOverhang;
    if (item.point) {
      const [px,py]=item.point;
      horizontal=Math.max(px-item.left,item.right-px);
      vertical=Math.max(py-item.top,item.bottom-py);
    }
    const padX=expansion*horizontal, padY=expansion*vertical;
    const outside=item.right+padX<left || item.left-padX>right || item.bottom+padY<top || item.top-padY>bottom;
    if (outside===item.outside) continue;
    item.outside=outside;
    if (item.slots) {
      for (const {element,anchor} of item.slots) {
        if (outside) element.remove();
        else anchor.before(element);
      }
      if (!outside && keepLaneLevel && item.overview) updateLanes(item.overview,laneLevel);
    } else item.element.classList.toggle('outside-viewport',outside);
  }
}

export function buildMap(map, world, profileGeography) {
  geography=profileGeography;
  labelLevels=[];
  detailZoom=undefined;
  overviewLanes=[];
  laneLevel=undefined;
  crossingsByLevel=[];
  viewportItems=[];
  plateLayers=null;
  geography.prepare?.();
  ({nodes,streets,landmarks,contours,annotations}=geography);
  searchable.length=0;
  world.replaceChildren();
  map.classList.add('preparing-map');
  map.classList.toggle('has-plate',Boolean(geography.plateScale));
  if (geography.plateScale) map.style.setProperty('--base-metabolite-font-size',minorMetaboliteFontSize+'px');
  map.classList.toggle('has-regional-detail',Boolean(geography.regionalDetail));
  if (!map.querySelector('#arrow-cat')) paintDefs(map);
  const {guideLayer,pathwayLayer,locationLayer}=drawGeography(world);
  const crossings=geography.plateScale?svg('defs',{class:'road-crossing-defs'},world):null;
  const reactionsLayers=drawReactions(world);
  const nodeLayer=drawNodes(world);
  // Centered location labels can cross a reaction. Paint their outlines above
  // the strokes to keep short labels legible inside small compartments.
  if (locationLayer) world.append(locationLayer);
  if (geography.plateScale) {
    plateLayers={...reactionsLayers,guideLayer,pathwayLayer,locationLayer,nodeLayer,crossings,markers:map.querySelector('#arrow-cat').parentNode};
    // Headings use the reference screen-sized typography. Reveal neighbors as
    // soon as both fit, without ever moving either anchor.
    const ranked=[];
    for (const item of labelLevels.sort((a,b)=>a.landmark.priority-b.landmark.priority)) {
      const {x,y}=item.landmark;
      const box=item.textNode.getBBox();
      item.centerOffset=item.landmark.centered ? -(box.y+box.height/2) : 0;
      const top=box.y+item.centerOffset;
      item.bounds={left:box.x,right:box.x+box.width,top,bottom:top+box.height};
      item.min=item.landmark.minimumZoom || 0;
      for (const other of ranked) {
        if (!other.landmark.route && item.min>=plateLocationFadeEnd) continue;
        const dx=x-other.landmark.x, dy=y-other.landmark.y;
        const a=item.bounds, b=other.bounds;
        const fitsX=dx>0 ? (b.right-a.left+12)/dx : dx<0 ? (a.right-b.left+12)/-dx : Infinity;
        const fitsY=dy>0 ? (b.bottom-a.top+6)/dy : dy<0 ? (a.bottom-b.top+6)/-dy : Infinity;
        const fits=Math.min(fitsX,fitsY);
        if (fits>other.min) item.min=Math.max(item.min,fits);
      }
      ranked.push(item);
    }
    // Center the measured text block across browsers, including multiline
    // headings. Do the SVG writes after all bounds have been read.
    for (const {textNode,centerOffset} of ranked) {
      if (!centerOffset) continue;
      for (const line of textNode.children) {
        line.setAttribute('y',Number(line.getAttribute('y'))+centerOffset);
      }
    }
    viewportItems=measureViewportItems(world);
    warmOverviewCrossings();
  }
  map.classList.remove('preparing-map');
  return [...searchable];
}

const smoothstep = (k,a,b) => {
  const t = mod((k-a)/(b-a),0,1);
  return t*t*(3-2*t);
};

function setDetailValue(element,name,value) {
  const next=String(value);
  if (element.style.getPropertyValue(name)!==next) element.style.setProperty(name,next);
}

export function setDetail(map,k) {
  if (k===detailZoom) return;
  detailZoom=k;
  for (const item of labelLevels) {
    const fades=item.landmark.minimumZoom>0;
    const opacity=fades
      ? smoothstep(k,item.min,item.min+secondaryPathwayFadeWidth).toFixed(3)
      : k<item.min ? '0.000' : '1.000';
    const hidden=opacity==='0.000';
    if (item.hidden!==hidden) item.group.classList.toggle('label-below-zoom',item.hidden=hidden);
    if (fades && item.opacity!==opacity) {
      item.group.style.setProperty('--pathway-reveal',item.opacity=opacity);
      item.group.classList.toggle('faint-pathway-title',Number(opacity)<=.15);
    }
  }
  const plate=Boolean(plateLayers);
  if (plate) {
    // Scope zoom styles to the SVG layers that use them. Changing an
    // inherited property on the root restyles the entire map in WebKit.
    const {guideLayer,pathwayLayer,locationLayer,roads,highlights,nodeLayer,markers}=plateLayers;
    setDetailValue(pathwayLayer,'--plate-heading-scale',1/k);
    setDetailValue(locationLayer,'--plate-heading-scale',1/k);
    const locationOpacity=(1-smoothstep(k,plateMinZoom,plateLocationFadeEnd)).toFixed(3);
    setDetailValue(locationLayer,'--location-detail',locationOpacity);
    map.classList.toggle('show-location-labels',locationOpacity!=='0.000');
    const symbolScale=Math.max(1,referenceMarkZoom/k);
    for (const layer of [guideLayer,roads,highlights,nodeLayer,markers]) setDetailValue(layer,'--plate-symbol-scale',symbolScale);
    const level=zoomLaneLevel(k);
    if (level!==laneLevel) {
      for (const {overview,outside} of viewportItems) if (overview && !outside) updateLanes(overview,level);
      laneLevel=level;
    }
  }
  // The hepatocyte plate uses a larger coordinate space than the reference
  // map. Its labels can become useful at lower camera scales.
  const enzymeDetail=plate ? smoothstep(k,.40,.49) : smoothstep(k,.66,.86);
  const layers = plate ? {
    'major-detail':[.15,.21], 'node-detail':[.19,.245], 'local-detail':[.43,.5],
  } : {
    'major-detail':[.31,.46], 'node-detail':[.56,.74], 'local-detail':[.98,1.17],
  };
  const enzymeOpacity=enzymeDetail.toFixed(3);
  for (const layer of plate?[plateLayers.names,plateLayers.pathwayLayer,plateLayers.locationLayer]:[map]) {
    setDetailValue(layer,'--enzyme-detail',enzymeOpacity);
  }
  for (const [id,[a,b]] of Object.entries(layers)) {
    const opacity=smoothstep(k,a,b).toFixed(3);
    const layer=plate?(id==='local-detail'?plateLayers.local:plateLayers.nodeLayer):map;
    setDetailValue(layer,'--'+id,opacity);
    if (plate) map.classList.toggle('show-'+id,opacity!=='0.000');
  }
  if (plate) map.classList.toggle('show-enzyme-detail',enzymeOpacity!=='0.000');
  map.classList.toggle('can-inspect-details',k>(plate ? .46 : 1.08));
  const pathways = 1-enzymeDetail;
  setDetailValue(plate?plateLayers.pathwayLayer:map,'--pathway-detail',pathways.toFixed(3));
  map.classList.toggle('can-inspect-pathways',pathways>.15);
  // At wider views, the cycle's guide is too short for the screen-sized title.
  map.classList.toggle('use-straight-pathway-labels',k<.34);
  const screenUnit=(1/k)+'px';
  if (plate) {
    const {pathwayLayer,locationLayer,names,nodeLayer,local}=plateLayers;
    for (const layer of [pathwayLayer,locationLayer,nodeLayer]) setDetailValue(layer,'--screen-unit',screenUnit);
    // The caption font and outline already sit at their caps through 1×.
    setDetailValue(names,'--screen-unit',k<=1?'1px':screenUnit);
    const minFontSize=minorMetaboliteScreenSize/k;
    const fontSize=Math.max(Math.min(minorMetaboliteFontSize,20/k),Math.min(42,minFontSize));
    setDetailValue(nodeLayer,'--minor-metabolite-font-size',fontSize+'px');
    setDetailValue(local,'--annotation-scale',fontSize/minorMetaboliteFontSize);
    setDetailValue(local,'--selected-annotation-scale',Math.max(fontSize,minFontSize)/minorMetaboliteFontSize);
  } else {
    setDetailValue(map,'--screen-unit',screenUnit);
    setDetailValue(map,'--annotation-scale',Math.min(1,annotationMaxScale/k));
  }
  const overviewStroke=plate ? Math.max(1,.195/k) : Math.min(2.05,Math.max(1,.39/k));
  setDetailValue(plate?plateLayers.roads:map,'--overview-stroke',overviewStroke);
  const corridorDetail = smoothstep(k,.26,.43);
  for (const layer of plate?[plateLayers.roads,plateLayers.nodeLayer]:[map]) {
    setDetailValue(layer,'--corridor-detail',corridorDetail.toFixed(3));
  }
  map.classList.toggle('show-detail-corridors',corridorDetail>.025);
  map.classList.toggle('can-inspect-enzymes',k>(plate ? .445 : .75));
  map.classList.toggle('can-inspect-names',k>(plate ? .215 : .64));
  if (map.classList.contains('has-regional-detail')) {
    map.classList.toggle('regional-fit',k<.27);
    map.classList.toggle('regional-landmarks',k<.54);
    map.style.setProperty('--regional-road',Math.max(1,.29/k));
    map.style.setProperty('--regional-mark',Math.max(1,.35/k));
  }
}

export function entityBounds(records) {
  const points = records.map(r=>r.point);
  return [Math.min(...points.map(p=>p[0])),Math.min(...points.map(p=>p[1])),
    Math.max(...points.map(p=>p[0])),Math.max(...points.map(p=>p[1]))];
}

export function carrierGroups() {
  const mappedCarriers = new Set(Object.values(reactions).flatMap(r=>Object.keys(mappedTerms(r)).map(id=>pool(id).chemical)));
  return [
  ...carrierFamilies.map(([label,ids])=>({
    label, members:ids.filter(id=>mappedCarriers.has(id)).map(id=>chemicals[id]),
  })),
  {label:'Enzyme-bound flavins', members:[...new Map(Object.values(reactions).flatMap(
    r=>(r.boundStates || []).map(state=>[state.id,{...state,color:state.id}]),
  )).values()]},
].filter(group=>group.members.length);
}
