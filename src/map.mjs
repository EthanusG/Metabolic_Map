import { motionLayer } from './map-motion.mjs';
import { coordinates, sideArrow, sidePassage, transportPattern } from './whole-cell-curves.mjs';
import { mapRouteLayout } from './map-route-layout.mjs';
import { crossingCuts } from './road-crossings.mjs';
import { chemicals, pool, reactions, routes, compartments, mappedTerms } from './chemistry.mjs';
import { minorMetaboliteFontSize, minorMetaboliteScreenSize, overviewClearance, laneOffset, placeParticipants, participantBands, headingX, routeCaption } from './hepatocyte-labels.mjs';
let nodes, streets, landmarks, contours, annotations, geography;
let labelLevels = [];
let activeHeading;
let stationCaptions = [], fullCaptions;
let detailZoom, overviewZoom=0;
let overviewLanes = [];
let laneLevel, laneTier, activeCuts;
let crossingsByLevel;
let guideLanes;
let viewportItems = [];
let plateLayers, motion;
let transportLanes=[], dashScale, dashExtra;
let participants=[];
let sideArrows=[], pairedArrows=[], sideLevel, sideScale, selectedScale;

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
// Extend the triangle beyond the round cap even on the coarsest
// strokes. Reserve its length when trimming the two approaches.
const stationTip=zoom=>Math.max(7.6,1.55/zoom);
// Give a fan of paired arrows room around the station as the dots grow.
const hubInset=zoom=>18*Math.sqrt(Math.min(zoom/.30,1));
const hubRadius=zoom=>9.2+.61*hubInset(zoom)*mod((zoom-.037)/.14,0,1);
const hubSpace=(id,zoom)=>nodes[id]?.hub ? hubInset(zoom)*referenceMarkZoom/zoom : 0;
const readingLevels=[.13,.18,.24,.30,.34,referenceMarkZoom];
let laneZoomLevels;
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

// The thumbnail uses the whole-cell layer, including its branch arms.
// Group paths by rank and ink so it stays independent of map interactions.
export function cellPreview({geography:geo,reactions:register}) {
  const [x,y,right,bottom]=geo.extent;
  const thumbnail=svg('svg',{class:'cell-preview has-plate',viewBox:[x,y,right-x,bottom-y].join(' '),
    'aria-hidden':'true',focusable:'false'});
  for (const {d,compartment} of geo.contours) {
    svg('path',{d,'data-compartment':compartment},thumbnail);
  }
  const tiers=[new Map(),new Map()];
  for (const [id,street] of Object.entries(geo.streets)) {
    if (street.representedBy || street.district || street.detail) continue;
    const ink=tiers[street.level===2?1:0],tone=register[id].tone;
    if (!ink.has(tone)) ink.set(tone,[]);
    ink.get(tone).push(street.d,...street.extra.map(part=>part.d));
  }
  for (const ink of tiers) {
    const lines=svg('g',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},thumbnail);
    for (const [tone,paths] of ink) svg('path',{d:paths.join(' '),stroke:'var(--'+tone+')'},lines);
  }
  return thumbnail;
}

// A Directions entry without a printed heading gets a name only while
// selected. Attach it to a real step near the middle of its mapped roads.
function selectionHeading(route,entry) {
  const points=[];
  for (const id of new Set(Object.keys(entry.steps).map(key=>geography.representatives[key] || key))) {
    const road=streets[id];
    if (!road) continue;
    const path=geography.measure(road.d);
    points.push(path.getPointAtLength(path.getTotalLength()/2));
  }
  if (!points.length) return;
  const middle=axis=>{
    const values=points.map(p=>p[axis]);
    return (Math.min(...values)+Math.max(...values))/2;
  };
  const cx=middle('x'),cy=middle('y');
  const distance=p=>Math.hypot(p.x-cx,p.y-cy);
  const {x,y}=points.reduce((a,b)=>distance(a)<distance(b)?a:b);
  return {route,text:routeCaption(route,entry.name),x,y,kind:'region',priority:Infinity,selectionOnly:true};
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
    const branch=svg('path',{d:guide.d,class:guide.detail?'branch-shaft corridor-detail':'branch-shaft','stroke-dasharray':'10 6','marker-end':'url(#arrow-secondary)'},guideLayer);
    geography.disclosure?.road(branch,guide);
    const halo=svg('path',{d:guide.d,class:'route-guide route-glow','data-route-guide':index},guideLayer);
    if (geography.composition) {
      const source=geography.measure(guide.d);
      const {coords}=source;
      const {ux,uy}=source.frameAtLength(source.getTotalLength());
      const points=[];
      for (let i=0;i<coords.length;i+=2) points.push([coords[i],coords[i+1]]);
      // Continuation lines get the lower crossing. Keep them attached to
      // their true endpoints, independently of the direction of the cycle.
      const item={index:overviewLanes.length,id:'guide-'+index,guide,paths:[branch,halo],
        curves:laneZoomLevels.map(()=>({d:guide.d,points,angle:Math.atan2(uy,ux)})),order:index-geography.guides.length,
        gaps:[],startPool:guide.from,endPool:guide.to};
      overviewLanes.push(item);
      guideLanes.push(item);
    }
  }
  const pathwayLayer=plate?svg('g',{class:'geography'},parent):base;
  const locationLayer = plate ? svg('g',{class:'geography'}) : null;
  const titles=[...landmarks];
  const labeled=new Set(landmarks.map(h=>h.route));
  if (geography.composition) for (const [route,entry] of Object.entries(routes)) {
    if (labeled.has(route)) continue;
    const title=selectionHeading(route,entry);
    if (title) {
      titles.push(title);
      labeled.add(route);
    }
  }
  for (const landmark of titles) {
    const { text, x, y, kind, curve, route, line, leader } = landmark;
    const aliases=[text.replaceAll('|',' '),landmark.aliases,routes[route]?.aliases].filter(Boolean).join(' ');
    const layer = route || !locationLayer ? pathwayLayer : locationLayer;
    const group = svg('g',{class:'landmark '+(route?'pathway-title':kind)},layer);
    if (landmark.structure) group.dataset.structure=landmark.structure;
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
      const mounted = plate && landmark.station && landmark.offset;
      const heading = fixedSize && !mounted ? svg('g',{transform:'translate('+x+' '+y+')'},group) : group;
      const station=mounted && nodes[landmark.station];
      // The wide and detailed names meet at .145× in 61-unit type.
      // Use its actual em offsets and optical size on both sides of that
      // boundary. Keep the overview's 11 px nominal height for clearance.
      const dx=station ? parseFloat(station.dx) : 0;
      const dy=station ? parseFloat(station.dy) : 0;
      const anchor=station ? station.anchor : landmark.align || 'middle';
      const leading=route ? 11.5 : landmark.structure==='droplet' ? 12 : landmark.structure ? 13 : 13.8;
      const baseline=landmark.selectionOnly ? (y<geography.extent[3]/2 ? 20 : -12-(text.split('|').length-1)*leading) : dy*61;
      const textNode = fixedSize
        ? label(heading,text,dx*61,baseline,'landmark-label plate-heading',anchor,leading)
        : label(heading,text,x,y,'landmark-label');
      if (fixedSize) {
        const compact=landmark.compact && label(heading,landmark.compact,dx*11,dy*11,
          'landmark-label plate-heading abbreviated',anchor,10.4);
        labelLevels.push({group,landmark,textNode,compact,unit:station ? 11/61 : 1});
      }
      if (route) register(group,'pathway:'+route,'pathway',routes[route].name,[x,y],{
        route,aliases,heading:fixedSize ? labelLevels.at(-1) : null,
      });
    }
  }
  // The route catalog also powers Directions, search and history for routes
  // whose names are not printed on the map.
  for (const [route, entry] of Object.entries(routes)) {
    if (labeled.has(route)) continue;
    const first=streets[Object.keys(entry.steps)[0]];
    const a=nodes[entry.from] || nodes[first?.from] || nodes[first?.to] || nodes[first?.extra?.[0]?.to] || nodes[entry.to], b=nodes[entry.to] || a;
    searchable.push({id:'pathway:'+route,type:'pathway',name:entry.name,aliases:entry.aliases,route,point:a?[(a.x+b.x)/2,(a.y+b.y)/2]:null});
  }
  return {guideLayer,pathwayLayer,locationLayer};
}

function frame(path, length, distance) {
  if (path.frameAtLength) return path.frameAtLength(distance);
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
  if (path.stroke) return path.stroke(start,end,offset,reverse,points);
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

// Build both arrows from one set of centerline distances. Insert every
// local attachment as a real Bézier boundary, after trimming around nodes.
// A selected annotation can be shown even at an overview scale.
function plateTracks(source,part,gap,fractions) {
  const length=source.getTotalLength();
  return laneZoomLevels.map(zoom=>{
    const scale=referenceMarkZoom/zoom;
    const tip=stationTip(zoom);
    // A through span must leave room for two station dots. Reserve
    // more of the shaft when both ends are hubs.
    const through=part.from && part.to;
    const bothHubs=through && nodes[part.from].hub && nodes[part.to].hub;
    const max=(length-tip)*(!through ? .61 : bothHubs ? .29 : .39);
    const offset=Math.sign(gap)*Math.min(Math.abs(gap)*scale*mod(.67+1.1*zoom,.74,1),31);
    const start=part.from ? 13*scale+hubSpace(part.from,zoom) : 0;
    const end=part.to ? 14*scale+hubSpace(part.to,zoom) : 0;
    const first=Math.min(max,start)+(start && gap ? tip : 0);
    const last=Math.min(max,end)+(end ? tip : 0);
    const sites=new Map(),knots=[];
    for (const fraction of fractions) {
      const s=mod(fraction*length,first+6,length-last-6);
      sites.set(fraction,source.frameAtLength(s));
      knots.push(s);
    }
    knots.sort((a,b)=>a-b);
    function draw(a,b,shift,reverse) {
      const points=[];
      const d=source.stroke(a,b,shift,reverse,points,knots);
      // The offset curve shares the source tangent at each trim. Use the
      // directed derivative at the marker, including on the opposite lane.
      const {ux,uy}=source.frameAtLength(reverse?a:length-b);
      const angle=reverse ? Math.atan2(-uy,-ux) : Math.atan2(uy,ux);
      return {d,points,angle};
    }
    return {offset,sites,forward:draw(Math.min(max,start),last,-offset,false),
      reverse:gap ? draw(first,Math.min(max,end),offset,true) : null};
  });
}

// Every secondary attachment is already a vertex in the sampled path.
// Cache its distance on each directed shaft, including the reverse trim.
function indexTransport(lane,{tracks,anchors}) {
  const levels=tracks.map(({sites,offset,forward,reverse})=>{
    const {points}=lane.reverse ? reverse : forward;
    let total=0;
    const lengths=points.map((p,i)=>{
      if (i) total+=Math.hypot(p[0]-points[i-1][0],p[1]-points[i-1][1]);
      return total;
    });
    const stops=anchors.map(({el,at})=>{
      const [x,y]=sites.get(at).point(0,lane.reverse ? offset : -offset);
      const index=points.findIndex(p=>Math.hypot(x-p[0],y-p[1])<.001);
      if (index<0) throw new Error('Missing transport attachment on '+lane.id);
      return {el,distance:lengths[index]};
    });
    return {total,stops};
  });
  lane.dashes=(level,k,scale,extra)=>{
    if (k>=.398) return;
    const {total,stops}=levels[level];
    const active=stops.filter(s=>k>participantBands[s.el.dataset.band] ||
      s.el.matches('.selected,.search-match,.route-endpoint'));
    return active.length && transportPattern(total,active.map(s=>s.distance),scale,extra);
  };
  transportLanes.push(lane);
}

export function refreshTransportDashes() {
  if (laneLevel===undefined) return;
  for (const {paths:[shaft],dashes} of transportLanes) {
    const pattern=dashes(laneLevel,detailZoom,dashScale,dashExtra);
    if (pattern) {
      shaft.style.strokeDasharray=pattern.array;
      shaft.style.strokeDashoffset=pattern.offset;
    } else if (shaft.style.strokeDasharray) {
      shaft.style.removeProperty('stroke-dasharray');
      shaft.style.removeProperty('stroke-dashoffset');
    }
  }
}

// Cache the wider separation and longer endpoint clearances needed when the
// symbols hold their size. The authored centerlines stay fixed.
function cacheOverviewLane(paths, source, length, start, end, offset, reverse, original, crossing, tracks) {
  if (tracks) {
    const curves=tracks.map(t=>reverse ? t.reverse : t.forward);
    overviewLanes.push({index:overviewLanes.length,paths,curves,reverse,...crossing});
    return;
  }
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

// Each disclosure tier has its own set of overpasses. A selected family can
// open early. Its temporary gaps must not leak into the cached plain view.
function crossingClips(level,tier,exceptions=false) {
  const key=3*level+tier;
  if (!exceptions && crossingsByLevel[key]) return crossingsByLevel[key];
  const zoom=laneZoomLevels[level];
  const scale=Math.max(1,(geography.composition ? .22 : .195)/zoom);
  const lanes=overviewLanes.map(road=>{
    const s=road.guide || streets[road.id];
    const hidden=geography.composition && !(exceptions ? geography.disclosure.visible(s,tier)
      : tier >= (s.detail ? 2 : s.district ? 1 : 0));
    const points=hidden ? [] : road.curves[level].points;
    const length=points.slice(1).reduce((sum,[x,y],i)=>
      sum+Math.hypot(x-points[i][0],y-points[i][1]),0);
    const rank=geography.composition && !road.guide ? (s.detail ? 0 : s.district ? 1 : 2)*3+s.level : 0;
    return {...road,composition:geography.composition,joined:Boolean(geography.composition && s.junctions?.length),
      order:road.order+rank*overviewLanes.length*2,points,length,arrowClearance:road.arrow ? 14*referenceMarkZoom/zoom : 0};
  });
  // Multiple antiports can share one physical return. Every copy must
  // pass above or below the same roads, even if the cargo changes.
  if (geography.composition) {
    const shared=new Map();
    for (const lane of lanes) if (lane.sharedLane && lane.length) {
      shared.set(lane.sharedLane,Math.max(lane.order,shared.get(lane.sharedLane) ?? 0));
    }
    for (const lane of lanes) if (lane.sharedLane && lane.length) lane.order=shared.get(lane.sharedLane);
  }
  const cuts=crossingCuts(lanes,scale,geography.composition ? (level===0 ? 43 : Math.max(14,2.8/zoom)) : undefined,
    geography.composition ? 32 : undefined);
  const [left,top,right,bottom]=geography.extent;
  // Keep the clip close to its shaft. The padding covers the Bézier control
  // hull, the scaled stroke and its arrowhead at every lane level.
  const padding=24+40*referenceMarkZoom/zoom;
  const clips=cuts.map((cut,index)=>{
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
  if (!exceptions) crossingsByLevel[key]=clips;
  return clips;
}

const zoomLaneLevel=k=>Math.max(0,laneZoomLevels.findLastIndex(zoom=>k>=zoom));

function updateLanes(lanes,level) {
  for (const road of lanes) {
    if (road.level!==level) {
      road.level=level;
      const {d}=road.curves[level];
      for (const path of road.paths) path.setAttribute('d',d);
    }
    const cut=activeCuts[road.index];
    if (cut===road.cut) continue;
    road.cut=cut;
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

function applyLanes(level,tier) {
  laneLevel=level;
  laneTier=tier;
  activeCuts=crossingClips(level,tier,geography.disclosure?.hasExceptions(tier));
  updateLanes(guideLanes,level);
  for (const {overview,outside} of viewportItems) if (overview && !outside) updateLanes(overview,level);
}

export function revealFamilies(selection) {
  const groups=geography.disclosure;
  const hadExceptions=groups.hasExceptions(laneTier);
  if (!groups.reveal(selection) || laneLevel===undefined) return;
  motion?.resetFamilies();
  if (hadExceptions || groups.hasExceptions(laneTier)) {
    applyLanes(laneLevel,laneTier);
    updateHeadings(detailZoom);
  }
}

function warmOverviewCrossings() {
  if (typeof requestIdleCallback!=='function') return;
  const cache=crossingsByLevel;
  let level=motion?0:1;
  function warm(deadline) {
    if (cache!==crossingsByLevel || deadline.timeRemaining()<12) return;
    const tier=disclosureTier(laneZoomLevels[level]);
    if (motion) motion.warm(level,tier);
    else crossingClips(level,tier);
    level++;
    if (level<=(motion?laneZoomLevels.length-1:3)) requestIdleCallback(warm);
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
  const point=frame(source,length,center).point(0,offset);
  if (geography.composition) group.style.transformOrigin=point[0]+'px '+point[1]+'px';
  return {group,point};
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

// A single label serves both directions. Scale around the nearer lane
// to keep lettering clear. The opposite lane is a fixed distance away
// in map units, so its attachment must compensate for label scaling.
function attachArrows(part,pivot,detail,ink,tracks,at,n,along,normal,bounds,participant) {
  const paired=!!tracks[0].offset, side=Math.sign(normal);
  function shaft(reverse) {
    const incoming=reverse ? n>0 : n<0;
    const path=svg('path',{class:'branch-shaft'+(reverse?' reverse':''),
      [incoming?'marker-mid':'marker-end']:'url(#arrow-secondary)'},detail);
    detail.insertBefore(path,ink);
    return {path,incoming};
  }
  const forward=shaft(false),back=paired && shaft(true);
  const [near,far]=side*tracks[0].offset>0 ? [back,forward] : [forward,back];
  const initial=tracks.at(-1).sites.get(at), spread=paired?6:0;
  // The far stem passes under the near shaft, without joining it.
  let bridge;
  if (far) {
    const id='side-crossing-'+sideArrows.length;
    const clip=svg('clipPath',{id},detail);
    bridge=svg('path',{},clip);
    far.path.setAttribute('clip-path','url(#'+id+')');
  }
  // Evaluate the same attachment for an SVG update or an in-flight
  // frame. Only the far stem depends on the continuous label scale.
  participant.project=level=>{
    const {offset,sites}=tracks[level], site=sites.get(at);
    const dx=(site.ux-initial.ux)*along-(site.uy-initial.uy)*normal;
    const dy=(site.uy-initial.uy)*along+(site.ux-initial.ux)*normal;
    const box={...bounds,x:bounds.x+dx,y:bounds.y+dy};
    const separation=side*Math.abs(offset);
    const [x,y]=site.point(0,separation);
    return {x,y,dx,dy,offset,site,separation,
      near:sideArrow(site,along-Math.sign(n)*spread,normal,0,box,near.incoming),
      far:far && (scale=>{
        const shift=-2*separation/scale;
        return {d:sideArrow(site,along+Math.sign(n)*spread,normal,shift,box,far.incoming),
          clip:sidePassage(site,shift)};
      }),
    };
  };
  let lastLevel,lastScale,current;
  function update(level,scale) {
    if (part.classList.contains('selected')) scale=selectedScale ?? scale;
    if (lastLevel===level && lastScale===scale) return;
    if (level!==lastLevel) {
      current=participant.project(level);
      const {site,offset,separation,dx,dy}=current;
      const translation=v=>'translate('+coordinates(v)+')';
      part.setAttribute('transform',translation(site.point(0,-offset)));
      if (paired) pivot.setAttribute('transform',translation([
        -site.uy*(separation+offset),site.ux*(separation+offset)]));
      // At the widest zoom a trim may move the knot onto a bend.
      // Rotate only the stems and translate the upright lettering.
      if (dx || dy) ink.setAttribute('transform',translation([dx,dy]));
      else ink.removeAttribute('transform');
      near.path.setAttribute('d',current.near);
    }
    if (far) {
      const stem=current.far(scale);
      far.path.setAttribute('d',stem.d);
      bridge.setAttribute('d',stem.clip);
    }
    lastScale=scale;
    lastLevel=level;
  }
  update(tracks.length-1,1);
  sideArrows.push(update);
  if (far) {
    pairedArrows.push(update);
    return selected=>update(sideLevel ?? tracks.length-1,(selected?selectedScale:sideScale) ?? 1);
  }
}

function branch(group, species, n, site, offset, [x,y,at,alignment,i=0], index, rId, bound = false, tracks) {
  const badge = bound || carrier.has(species.chemical);
  const plate = Boolean(geography.plateScale);
  const content = (Math.abs(n) === 1 ? '' : Math.abs(n) + '× ') + (species.mapName || species.name);
  if (tracks) site=tracks.at(-1).sites.get(at);
  const origin = site.point(0,offset);
  const dx=x-origin[0], dy=y-origin[1];
  // Limit the run along the lane so the arc rounds outward before the
  // thickness of the main shaft can swallow its visible part.
  const along = mod((dx*site.ux+dy*site.uy)*Math.sign(n),12,24)*Math.sign(n);
  const offsetFromLane = -dx*site.uy+dy*site.ux;
  const side=Math.sign(offsetFromLane) || 1;
  const shift=tracks ? side*Math.abs(offset)-offset : 0;
  const normal = mod(Math.abs(offsetFromLane-shift),tracks ? 28 : 34,geography.composition ? 54 : 44)*side;
  const lx=along*site.ux-normal*site.uy, ly=along*site.uy+normal*site.ux;
  const part=svg('g',{class:'local-annotation ' + (badge?'carrier tone-'+species.color:'small-molecule'),
    transform:'translate('+pointString(origin)+')'},group);
  // Scaling about the attachment contracts the entire annotation together.
  const pivot=tracks && offset ? svg('g',{},part) : part;
  const detail=svg('g',{class:'branch-detail'},pivot);
  const ink=tracks ? svg('g',{},detail) : detail;
  const text = label(ink,content,lx,ly+(plate?6:4),'branch-label',alignment);
  const textBounds = text.getBBox();
  const width = Math.max(24,textBounds.width+10);
  const labelCenter = textBounds.x+textBounds.width/2;
  const height = plate ? Math.max(20,textBounds.height+4) : 20;
  const top = plate ? textBounds.y+(textBounds.height-height)/2 : ly-10;
  const shapeBounds = {x:labelCenter-width/2,y:top,width,height};
  const shape = svg('rect',{...shapeBounds,rx:badge?height/2:5,
    class:badge?'carrier-shape':'branch-hit'},ink);
  ink.insertBefore(shape,text);
  let selectBranch;
  if (tracks) {
    part.dataset.part=i;
    const {x,y,width,height}=badge?shapeBounds:textBounds;
    const drawing={content,alignment,lx,ly:ly+6,width,shape:badge && shapeBounds,tone:species.color};
    selectBranch=attachArrows(part,pivot,detail,ink,tracks,at,n,along,normal,{x,y,width,height},drawing);
    const family=carrierFamilies.find(([,list])=>list.includes(species.chemical))?.[0];
    const labelShift=x+width/2-lx,baseline=y+height/2-ly;
    participants.push({
      el:part,badge,drawing,compartment:species.compartment,group:rId+':'+(family || index),
      priority:(badge?8:0)+streets[rId].level+(species.chemical==='h'?0:1),
      earliest:badge ? 0 : ['h','h2o'].includes(species.chemical) ? 2 : 1,
      at(level,scale) {
        const t=tracks[level],a=t.sites.get(at);
        const [ox,oy]=a.point(0,side*Math.abs(t.offset));
        const [px,py]=a.point(along*scale,normal*scale+side*Math.abs(t.offset));
        return {box:[px+labelShift*scale,py+baseline*scale,width*scale+5,height*scale+2],
          stem:[(ox+px)/2,(oy+py)/2,8,8]};
      },
    });
  } else {
    const d = branchArc(site,lx,ly,badge?shapeBounds:textBounds,Math.sign(n));
    const shaft = svg('path',{d,class:'branch-shaft',...(n>0?{'marker-end':'url(#arrow-secondary)'}:{})},detail);
    detail.insertBefore(shaft,shape);
  }
  if (geography.composition && !bound) part.dataset.pool=species.id;
  const metadata=bound?{color:species.color}:{pool:species.id};
  register(part,(bound?'bound:':'local:')+rId+':'+index,bound?'cofactor':'local',
    species.name,[origin[0]+labelCenter-site.uy*shift,origin[1]+ly+site.ux*shift],{
      ...metadata,selectBranch,reaction:rId,n,aliases:species.aliases,location:species.location,
    });
  if (bound) part.setAttribute('aria-label',species.name+' · Enzyme-bound cofactor');
  return part;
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

// The index includes biochemical context for drawn, shared and unplotted
// reactions alike. These search terms are separate from display aliases.
function reactionSearchTerms(r) {
  return [r.short,r.aliases,r.catalogName,r.catalogShort,r.nameAliases?.join(' '),r.stepDetail,
    r.ec,r.interface,r.cofactors?.join(' '),
    ...r.regulation.map(e=>[e.effect,e.mechanism,e.regulator].join(' ')),
  ].filter(Boolean).join(' ');
}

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
    if (geography.composition) {
      group.dataset.rank=s.level;
      geography.disclosure.road(group,s);
    }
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
    const partsOnMap = annotations[id] || {};
    let site, spine, captionSpine;
    const spines=[];
    const core = new Set();
    for (const [i, part] of parts.entries()) {
      if (part.from) core.add(part.from);
      if (part.to) core.add(part.to);
      const centerline = svg('path',{d:part.d,class:'source-curve'},group);
      const source = geography.measure?.(part.d) ?? centerline;
      const length = source.getTotalLength();
      const gap = reversible ? (s.forwardInside?-1:1)*laneOffset(r.tone==='transport',geography.composition) : 0;
      const start = part.from ? 13 : 0, end = part.to ? 14 : 0;
      if (!i) {
        site = frame(source,length,length * (s.at ?? .52));
        spine = { source,length,gap };
      }
      const tracks=geography.composition && plateTracks(source,part,gap,
        Object.values(partsOnMap).filter(p=>(p[4] ?? 0)===i).map(p=>p[2]));
      spines.push({source,length,gap,tracks});
      if (i === (s.captionBranch ?? 0)) captionSpine = { source,length };
      const full=tracks && tracks.at(-1);
      const points=full ? full.forward.points : geography.plateScale ? [] : undefined;
      const tip=geography.composition ? stationTip(referenceMarkZoom) : 0;
      const near=start+hubSpace(part.from,referenceMarkZoom), far=end+hubSpace(part.to,referenceMarkZoom);
      const forward = full ? full.forward.d : lane(source,length,near,far ? far+tip : 0,-gap,false,13,points);
      const tone = primary[r.tone];
      svg('path',{d:part.d,class:'route-glow route-center'},routeHalo);
      const forwardHalo=svg('path',{d:forward,class:'route-glow route-forward','data-route-part':'forward:'+i},routeHalo);
      svg('path',{d:part.d,class:'reaction-hit'},group);
      const marker=s.annotationLayout && r.uncertain?'working':tone;
      const forwardShaft=svg('path',{d:forward,class:'shaft ' + tone, ...(part.to || part.toLocal ? {'marker-end':'url(#arrow-'+marker+')'} : {})},lanes);
      if (points) cacheOverviewLane([forwardShaft,forwardHalo],source,length,start,end,-gap,false,
        {d:forward,points},{id,tone,center:part.d,gaps,part:i,sharedLane:part.sharedLane,order:2*order+1,startPool:part.from,endPool:part.to,arrow:part.to || part.toLocal},tracks);
      if (reversible) {
        const backTone = r.reverse || tone;
        const reversePoints=full ? full.reverse.points : points ? [] : undefined;
        const reverse=full ? full.reverse.d : lane(source,length,near ? near+tip : 0,far,gap,true,13,reversePoints);
        const reverseHalo=svg('path',{d:reverse,class:'route-glow route-reverse','data-route-part':'reverse:'+i},routeHalo);
        const reverseShaft=svg('path',{d:reverse,class:'shaft reverse ' + backTone,
          ...(!part.from ? {} : {'marker-end':'url(#arrow-'+backTone+')'})},reverseLayer);
        if (reversePoints) cacheOverviewLane([reverseShaft,reverseHalo],source,length,start,end,gap,true,
          {d:reverse,points:reversePoints},{id,tone:backTone,gaps,part:i,sharedLane:part.sharedLane,order:2*order,startPool:part.to,endPool:part.from,arrow:part.from},tracks);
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
      reaction:id, variants:s.represents, core:[...core].map(key=>nodes[key]?.pool || key), aliases:reactionSearchTerms(r),
      location:compartments[r.location], halo:routeHalo, localGroup,
      overview:geography.plateScale?overviewLanes.slice(firstLane):null,
    });
    const caption = reactionCaption(names,id,s.captionText || compactCaptions[id] || r.short,captionSpine,s.caption);
    register(caption.group,'enzyme:'+id,'enzyme',r.name,caption.point,{
      reaction:id, location:record.location, aliases:record.aliases,
    });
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
      const el=branch(localGroup,name?{...compound,mapName:name}:compound,n,stem,-attachment.gap,placement,key,id,false,attachment.tracks);
      if (attachment.tracks && r.tone==='transport') (attachment.anchors ??= []).push({el,at:placement[2]});
    }
    for (const state of r.boundStates || []) {
      const placement=placementFor(state.id,state.n);
      const attachment=spines[placement[4] ?? 0];
      const stem=frame(attachment.source,attachment.length,attachment.length*placement[2]);
      branch(localGroup,{...state,color:state.id,location:record.location},state.n,stem,-attachment.gap,placement,state.id,id,true,attachment.tracks);
    }
    if (geography.composition && r.tone==='transport') {
      for (const lane of record.overview) {
        const spine=spines[lane.part];
        if (spine.anchors) indexTransport(lane,spine);
      }
    }
    for (const alias of s.represents || []) {
      const variant=reactions[alias];
      searchable.push({id:'reaction:'+alias,type:'reaction',name:variant.name,reaction:alias,
        point:record.point,core:record.core,location:compartments[variant.location],
        aliases:reactionSearchTerms(variant)});
    }
    if (s.annotationLayout && r.regulation.length) {
      const regulation = s.annotationLayout.regulation || [.64,64*Math.sign(s.caption[1])];
      drawRegionalRegulation(caption.group,captionSpine.source,captionSpine.length,regulation,r,s.annotationLayout.regulator);
      caption.group.setAttribute('aria-label',r.name+' · '+r.regulation.length+' regulatory annotations');
    }
  }
  return {roads,highlights,local,names};
}

// Search also indexes chemistry without a road or a permanently plotted pool.
// Only real positions may move the camera.
function addCatalogEntries() {
  if (!geography.coverage) return;
  const seen=new Set(searchable.map(item=>item.pool));
  const shared=new Map();
  if (geography.composition) {
    const layout=mapRouteLayout(geography,reactions);
    for (const id of Object.keys(geography.representatives)) {
      for (const {from,fromStation,to,toStation} of layout.links(id)) {
        for (const [key,station] of [[from,fromStation],[to,toStation]]) {
          if (seen.has(key) || key===station) continue;
          if (!shared.has(key)) shared.set(key,new Set());
          shared.get(key).add(station);
        }
      }
    }
  }
  for (const [id,r] of Object.entries(reactions)) {
    const coverage=geography.coverage[id];
    if (coverage.mode==='detail') {
      searchable.push({id:'reaction:'+id,type:'reaction',reaction:id,name:r.name,
        location:compartments[r.location],core:r.backbone,
        aliases:reactionSearchTerms(r)});
    }
    for (const key of Object.keys(r.terms)) {
      if (seen.has(key)) continue;
      seen.add(key);
      const p=pool(key),stations=[...shared.get(key) || []];
      const node=nodes[stations[0]];
      searchable.push({id:'pool:'+key,type:'pool',pool:key,name:p.name,location:p.location,
        stations,point:node?[node.x,node.y]:null,
        aliases:[key,p.aliases].join(' ')});
    }
  }
}

function drawNodes(parent) {
  const layer = svg('g',{class:'node-layer'},parent);
  const anchors=new Map(labelLevels.filter(l=>l.landmark.station).map(l=>[l.landmark.station,l.group]));
  const overviewStations = new Set(Object.values(streets)
    .filter(street=>!street.detail)
    .flatMap(street=>[street,...(street.extra || [])].flatMap(part=>[part.from,part.to])));
  for (const [id,n] of Object.entries(nodes)) {
    const p = pool(n.pool || id);
    const className = 'metabolite tone-'+p.color+(n.major?' major':'')+
      (overviewStations.has(id)?'':' corridor-detail');
    const g = svg('g',{class:className,transform:'translate('+n.x+' '+n.y+')',tabindex:0},layer);
    const caption = n.label || p.name;
    geography.disclosure?.station(g,id);
    svg('circle',{r:19,class:'node-hit'},g);
    svg('circle',{r:n.major?16:13,class:'node-halo'+(n.hub?' hub':'')},g);
    svg('circle',{r:n.major?9.2:7.2,class:'node-dot'+(n.hub?' hub':'')},g);
    const name=label(g,caption,n.dx,n.dy,'node-name',n.anchor);
    if (geography.composition) {
      // Letter heights are capped at reading scale. Keep each label's
      // near edge clear of the marker and both antiparallel shafts.
      const dx=parseFloat(n.dx), dy=parseFloat(n.dy)-.35;
      const edge=n.labelOffsetFloor;
      name.style.transform='translate(calc('+dx+' * max(0px,'+edge+'px - 1em)),calc('+dy+' * max(0px,'+edge+'px - 1em)))';
    }
    if (geography.composition && n.shortLabel) stationCaptions.push({
      line:name.firstChild, full:caption, short:n.shortLabel,
    });
    if (geography.composition && anchors.has(id)) {
      // The two levels belong to the same station. A single CSS state
      // switches them for search, focus, selection and the tracker.
      g.classList.add('named-at-fit');
      const title=anchors.get(id);
      title.dataset.station=id;
      svg('g',{class:'geography'},g).append(title);
    }
    if (n.overviewLabel) {
      const text=label(g,n.overviewLabel,0,0,'regional-node-overview',n.anchor);
      text.style.setProperty('--regional-label-x',n.anchor==='middle'?0:6*Math.sign(n.dx));
      text.style.setProperty('--regional-label-y',n.dy<-12?-7:n.dy>12?14:4);
    }
    const aliases=geography.plateScale ? [p.aliases,caption.replaceAll('|',' '),n.searchLabel,p.id].join(' ') : p.aliases;
    register(g,'node:'+id,'node',p.name,[n.x,n.y],{
      pool:n.pool || id, location:p.location, aliases:n.shortLabel ? aliases+' '+n.shortLabel : aliases,
    });
    if (geography.composition) g.setAttribute('aria-label',p.name+' · '+p.location);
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
  const overflow=geography.composition ? sceneMargin+8 : 72;
  const left=(-x-overflow)/k, top=(-y-overflow)/k;
  const right=(width-x+overflow)/k, bottom=(height-y+overflow)/k;
  // At wider zooms, symbols and selected labels can extend farther from
  // their anchors. This scale conservatively bounds both the largest node
  // label and the branch scale measured above.
  const captionZoom=geography.composition ? 10.5/minorMetaboliteFontSize : referenceMarkZoom;
  const expansion=Math.max(0,captionZoom/k-1);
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
  motion?.destroy();
  motion=null;
  geography=profileGeography;
  laneZoomLevels=geography.composition ? [.07,.094,...readingLevels] : [.10,...readingLevels];
  labelLevels=[];
  activeHeading=undefined;
  stationCaptions=[];
  fullCaptions=true;
  detailZoom=undefined;
  overviewZoom=0;
  overviewLanes=[];
  guideLanes=[];
  laneLevel=laneTier=activeCuts=undefined;
  crossingsByLevel=[];
  viewportItems=[];
  plateLayers=null;
  participants=[];
  sideArrows=[];
  transportLanes=[];
  pairedArrows=[];
  sideLevel=sideScale=selectedScale=undefined;
  geography.prepare?.();
  geography.disclosure?.reset();
  ({nodes,streets,landmarks,contours,annotations}=geography);
  searchable.length=0;
  world.replaceChildren();
  map.classList.add('preparing-map');
  map.classList.toggle('whole-cell',Boolean(geography.composition));
  map.classList.toggle('has-plate',Boolean(geography.plateScale));
  if (geography.plateScale) map.style.setProperty('--base-metabolite-font-size',minorMetaboliteFontSize+'px');
  map.classList.toggle('has-regional-detail',Boolean(geography.regionalDetail));
  if (!map.querySelector('#arrow-cat')) paintDefs(map);
  const {guideLayer,pathwayLayer,locationLayer}=drawGeography(world);
  const crossings=geography.plateScale?svg('defs',{class:'road-crossing-defs'},world):null;
  const reactionsLayers=drawReactions(world);
  const nodeLayer=drawNodes(world);
  addCatalogEntries();
  // Centered location labels can cross a reaction. Paint their outlines above
  // the strokes to keep short labels legible inside small compartments.
  if (geography.composition) world.append(pathwayLayer);
  if (locationLayer) world.append(locationLayer);
  if (geography.plateScale) {
    plateLayers={...reactionsLayers,guideLayer,pathwayLayer,locationLayer,nodeLayer,crossings,markers:map.querySelector('#arrow-cat').parentNode};
    // Headings use the reference screen-sized typography. Reveal neighbors as
    // soon as both fit, without ever moving either anchor.
    const clearance=geography.composition && overviewClearance(geography);
    const ranked=[];
    const ordered=labelLevels.sort((a,b)=>a.landmark.priority-b.landmark.priority);
    for (const title of ordered) {
      if (title.compact) title.short={landmark:title.landmark,textNode:title.compact};
      for (const item of title.short ? [title,title.short] : [title]) {
        const {x,y}=item.landmark;
        const box=item.textNode.getBBox();
        const unit=item.unit || 1;
        item.centerOffset=item.landmark.centered && !item.landmark.station ? -(box.y+box.height/2) : 0;
        const top=box.y+item.centerOffset;
        item.bounds={left:box.x*unit,right:(box.x+box.width)*unit,top:top*unit,bottom:(top+box.height)*unit};
        // WebKit's tspan.getBBox() can return the width of the entire
        // paragraph. Measure each line independently, including tracking.
        const scale=item.textNode.getScreenCTM().a;
        item.widths=Array.from(item.textNode.children,line=>line.getBoundingClientRect().width/scale);
        if (item.landmark.selectionOnly) continue;
        if (item===title && item.landmark.station) {
          nodes[item.landmark.station].overviewBox={x,y,...item.bounds};
        }
        // Full structure names are geographic anchors. They reserve
        // space first, even when a road goes through their center.
        if (item.landmark.structure) {
          item.min=0;
          ranked.push(item);
          continue;
        }
        if (clearance) clearance(item);
        else item.min=item.landmark.minimumZoom || 0;
        for (const other of ranked) {
          if (item.landmark===other.landmark) continue;
          if (!other.landmark.route && item.min>=(geography.composition ? .154 : plateLocationFadeEnd)) continue;
          const dx=x-other.landmark.x, dy=y-other.landmark.y;
          const a=item.bounds, b=other.bounds;
          const spacing=geography.composition && item.landmark.station ? 6 : 12;
          const fitsX=dx>0 ? (b.right-a.left+spacing)/dx : dx<0 ? (a.right-b.left+spacing)/-dx : Infinity;
          const fitsY=dy>0 ? (b.bottom-a.top+spacing/2)/dy : dy<0 ? (a.bottom-b.top+spacing/2)/-dy : Infinity;
          const fits=Math.min(fitsX,fitsY,other.landmark.structure ? .145 : Infinity);
          if (fits>other.min) item.min=Math.max(item.min,fits);
        }
        ranked.push(item);
      }
    }
    // Adjacent names share a little space on compact maps. Use the actual
    // measured type boxes instead of estimating widths from character count.
    const areas=new Map(ranked.filter(t=>t.landmark.structure).map(t=>[t.landmark.structure,t]));
    for (const [left,right] of [['droplet','erTube'],['outerMito','peroxisome']]) {
      if (!areas.has(left) || !areas.has(right)) continue;
      const pair=[areas.get(left),areas.get(right)];
      for (const item of pair) item.neighbors=pair;
    }
    // Center the measured text block across browsers, including multiline
    // headings. Do the SVG writes after all bounds have been read.
    for (const {textNode,centerOffset} of ranked) {
      if (!centerOffset) continue;
      for (const line of textNode.children) {
        line.setAttribute('y',Number(line.getAttribute('y'))+centerOffset);
      }
    }
    if (geography.composition) {
      placeParticipants(geography,participants,laneZoomLevels);
    }
    viewportItems=measureViewportItems(world);
    if (geography.composition && typeof Path2D==='function') {
      const stations=searchable.filter(r=>r.type==='node' && r.el)
        .map(({el,id})=>({el,key:id.slice(5),node:nodes[id.slice(5)]}));
      // Badge fills are fixed. Lettering follows the current Map key ink
      // even on branches that were offscreen when the appearance changed.
      const palette=new Map();
      const branches=participants.map(({drawing,el,badge})=>{
        if (badge && !palette.has(drawing.tone))
          palette.set(drawing.tone,getComputedStyle(el.querySelector('.carrier-shape')).fill);
        return {...drawing,el,fill:palette.get(drawing.tone),band:+el.dataset.band};
      });
      const enzymes=viewportItems.filter(item=>item.element.classList.contains('enzyme-caption'));
      motion=motionLayer(map,{stations,labels:labelLevels,lanes:overviewLanes,streets,branches,enzymes,
        heading:headingState,metrics:cellMetrics,clips:crossingClips,groups:geography.disclosure});
    }
    participants=[];
    warmOverviewCrossings();
  }
  map.classList.remove('preparing-map');
  return [...searchable];
}

const smoothstep = (k,a,b) => {
  const t = mod((k-a)/(b-a),0,1);
  return t*t*(3-2*t);
};

const districtVisibility=k=>smoothstep(k,.108,.13);
const corridorVisibility=k=>smoothstep(k,.18,.24);
const disclosureTier=k=>geography.composition
  ? (corridorVisibility(k)>.025 ? 2 : districtVisibility(k)>.025 ? 1 : 0) : 2;

function setDetailValue(element,name,value) {
  const next=String(value);
  if (element.style.getPropertyValue(name)!==next) element.style.setProperty(name,next);
}

export function setDetail(map,k,fit=overviewZoom) {
  if (k===detailZoom && fit===overviewZoom) return;
  overviewZoom=fit;
  detailZoom=k;
  if (stationCaptions.length && fullCaptions!==(k>=.43)) {
    fullCaptions=k>=.43;
    for (const {line,full,short} of stationCaptions) line.textContent=fullCaptions ? full : short;
  }
  updateHeadings(k);
  updateLayerDetail(map,k);
}

function titleThreshold(item,tier) {
  let min=item.min;
  if (item.conflicts) {
    for (const [group,scale] of item.conflicts) {
      if (tier>=(group==='unsaturated'?2:1) || geography.disclosure.isOpen(group)) min=Math.max(min,scale);
    }
  }
  return min;
}

// A clipped band beyond the screen lets the compositor translate the
// live SVG, including its highlighted overlays, between viewport updates.
export const sceneMargin=176;
export const localDetailZoom=participantBands[0];
export function drawMotion(view,size) {
  // Beyond this scale, SVG caps change the widths and type sizes independently.
  return motion && view.k<1.08 && motion.draw(view,size);
}
export function hideMotion() { motion?.hide(); }

// Both views use the same lane geometry, stroke hierarchy and disclosure
// boundaries. The canvas never chooses a pathway, a label or a zoom tier.
const cellLevels={
  'major-detail':[.129,.145], 'node-detail':[.182,.224], 'local-detail':[localDetailZoom,.32],
};

const areaSize=k=>.78+.22*smoothstep(k,.012,.051);
function cellMetrics(k) {
  const level=zoomLaneLevel(k), tier=disclosureTier(k);
  const overviewStroke=mod(.205/k,mod(1.17/k,.56,1),7);
  const symbolScale=mod(.398/k,1,7.7);
  const read=smoothstep(k,.065,.185);
  const arrow=mod(1.08/k,.68,Math.min(.84+1.2*k,1));
  // Round caps occupy part of each transport gap.
  const extra=mod(7*overviewStroke+1.75/k-6*symbolScale,0,3.4*symbolScale);
  return {
    level,tier,overviewStroke,symbolScale,extra,enzyme:smoothstep(k,.61,.79),
    // Scale the entire selected baseline around its authored midpoint.
    // Enlarging only the letters truncates a textPath at both ends.
    enzymeScale:Math.max(1,10.5/(13*k)),
    bands:participantBands.map(min=>+smoothstep(k,min,min+.028).toFixed(3)),
    annotationScale:mod(10.5/k,minorMetaboliteFontSize,55)/minorMetaboliteFontSize,
    selectedScale:Math.max(1,10.5/(minorMetaboliteFontSize*k)),
    location:(1-smoothstep(k,.113,.145)).toFixed(3),
    areas:(1-smoothstep(k,Math.max(.113,overviewZoom*1.08),Math.max(.145,overviewZoom*1.4))).toFixed(3),
    areaSize:areaSize(k),
    // Meet the same 61-unit station caption on its way to reading size.
    stationSize:1-(1-.145*61/11)*smoothstep(k,.116,.145),
    major:+smoothstep(k,...cellLevels['major-detail']).toFixed(3),
    minor:+smoothstep(k,...cellLevels['node-detail']).toFixed(3),
    district:districtVisibility(k),corridor:corridorVisibility(k),
    hub:hubRadius(mod(k,laneZoomLevels[0],referenceMarkZoom)),tip:stationTip(laneZoomLevels[level]),
    arrowX:arrow*symbolScale,arrowY:arrow*Math.max(.89,symbolScale*.69),
    principal:(10.7-3.7*read)*overviewStroke,paired:(8.5-2.5*read)*overviewStroke,
    light:(5.8+1.2*read)*overviewStroke,guideWeight:mod(.85/k,2.35,17),
  };
}

// A label fades into the space that clears for it. A newly visible set
// of roads displaces conflicting titles at the speed of the roads' fade.
function labelStyle(item,k,tier) {
  if (item.landmark.selectionOnly) return {opacity:'0.000',size:1};
  const h=item.landmark, threshold=titleThreshold(item,tier);
  const short=Boolean(item.short && k<threshold);
  const chosen=short ? item.short : item;
  if (!geography.composition) {
    const min=chosen.min, fades=h.minimumZoom>0;
    const alpha=fades ? smoothstep(k,min,min+secondaryPathwayFadeWidth) : Number(k>=min);
    return {short,opacity:alpha.toFixed(3),fades};
  }
  if (h.structure) {
    // Keep the full area name within its opening while room permits.
    // On very small maps preserve a readable minimum and its outline.
    const width=item.bounds.right-item.bounds.left;
    const size=h.openSpan ? Math.min(1,Math.max(.8,h.openSpan*k/width)/areaSize(k)) : 1;
    return {opacity:'1.000',fades:true,dx:areaShift(item,k),size};
  }
  // Anything that already fits in the initial overview starts at full
  // contrast. Farther in, reveal new titles over a relative zoom interval.
  const reveal=min=>min<=overviewZoom ? Number(k>=min) : smoothstep(k,min,min+mod(min*.1,.004,.023));
  let alpha=reveal(item.short ? Math.min(item.min,item.short.min) : item.min);
  for (const [group,min] of chosen.conflicts) {
    const opening=geography.disclosure.isOpen(group) ? 1 :
      group==='unsaturated' ? corridorVisibility(k) : districtVisibility(k);
    alpha=Math.min(alpha,1-opening*(1-reveal(min)));
  }
  let size=1;
  if (item.short && !short && h.text===h.compact) {
    const ratio=(item.short.bounds.right-item.short.bounds.left)/(item.bounds.right-item.bounds.left);
    size=ratio+(1-ratio)*reveal(threshold);
  }
  return {short,opacity:alpha.toFixed(3),fades:true,size:size*(chosen.unit || 1)};
}

export function prioritizeHeading(title) {
  if (title===activeHeading) return;
  activeHeading=title;
  if (detailZoom) updateHeadings(detailZoom);
}

function headingState(item,k,tier) {
  const state=labelStyle(item,k,tier);
  if (!geography.composition) return state;
  const h=item.landmark;
  if (item===activeHeading) {
    return {...state,opacity:'1.000',fades:true,dx:headingX(item,k,geography.extent)-h.x};
  }
  if (!activeHeading || !+state.opacity) return state;
  // Reserve the selected title's footprint even while its neighbors
  // fade. Do this in map space so panning never reshuffles names.
  const primary=labelStyle(activeHeading,k,tier);
  const a=primary.short ? activeHeading.short.bounds : activeHeading.bounds;
  const focus=activeHeading.landmark;
  const x=(h.x+(state.dx || 0)-headingX(activeHeading,k,geography.extent))*k;
  const y=(h.y-focus.y)*k;
  const b=state.short ? item.short.bounds : item.bounds;
  const scale=h.structure ? areaSize(k)*state.size : 1;
  const gap=Math.max(x+b.left*scale-a.right*primary.size,a.left*primary.size-x-b.right*scale,
    y+b.top*scale-a.bottom*primary.size,a.top*primary.size-y-b.bottom*scale);
  return {...state,opacity:(state.opacity*smoothstep(gap,1,6)).toFixed(3),fades:true};
}

// Full names are fixed at their centers on normal maps. When the entire
// cell is narrower than a phone, keep the two adjacent upper labels apart
// and the right edge of each label inside the map.
function areaShift(item,k) {
  const size=areaSize(k), edge=geography.extent[2]*k+8;
  const limit=t=>edge-t.bounds.right*size;
  const center=item.landmark.x*k;
  if (!item.neighbors) return Math.min(0,limit(item)-center)/k;
  const [a,b]=item.neighbors;
  const gap=(a.bounds.right-b.bounds.left)*size+5;
  const left=a.landmark.x*k,right=b.landmark.x*k;
  const x=Math.min(limit(b),right+Math.max(0,gap-right+left)*.5);
  return ((item===b ? x : Math.min(left,x-gap))-center)/k;
}

function updateHeadings(k) {
  const tier=disclosureTier(k);
  for (const item of labelLevels) {
    const {dx=0,short,opacity,fades,size=1}=headingState(item,k,tier);
    if ((dx || item.dx) && dx!==item.dx) {
      item.group.setAttribute('transform','translate('+dx+' 0)');
      item.dx=dx;
    }
    if ((item.size || 1)!==size) item.group.style.setProperty('--title-size',item.size=size);
    if (item.short && short!==item.useShort) {
      item.textNode.style.display=short?'none':'';
      item.compact.style.display=short?'':'none';
      item.useShort=short;
    }
    const hidden=opacity==='0.000';
    if (item.hidden!==hidden) item.group.classList.toggle('label-below-zoom',item.hidden=hidden);
    if (fades && item.opacity!==opacity) {
      item.group.style.setProperty('--pathway-reveal',item.opacity=opacity);
      item.group.classList.toggle('faint-pathway-title',Number(opacity)<=.15);
    }
  }
}

function updateLayerDetail(map,k) {
  const plate=Boolean(plateLayers);
  const ink=geography.composition && cellMetrics(k);
  const overviewStroke=ink ? ink.overviewStroke
    : plate ? Math.max(1,.195/k) : Math.min(2.05,Math.max(1,.39/k));
  if (plate) {
    // Scope zoom styles to the SVG layers that use them. Changing an
    // inherited property on the root restyles the entire map in WebKit.
    const {guideLayer,pathwayLayer,locationLayer,roads,highlights,nodeLayer,markers}=plateLayers;
    setDetailValue(pathwayLayer,'--plate-heading-scale',1/k);
    // Fixed-size locator titles leave the map before detail zoom. Once
    // hidden, their transform must not invalidate every station on a pinch.
    const locatorScale=ink && !+ink.location ? 1 : 1/k;
    setDetailValue(locationLayer,'--plate-heading-scale',ink ? (+ink.areas ? ink.areaSize/k : 1) : locatorScale);
    if (ink) setDetailValue(nodeLayer,'--plate-heading-scale',locatorScale*ink.stationSize);
    const locationOpacity=ink ? ink.location : (1-smoothstep(k,plateMinZoom,plateLocationFadeEnd)).toFixed(3);
    setDetailValue(locationLayer,'--location-detail',ink?.areas ?? locationOpacity);
    if (ink) map.classList.toggle('show-areas',ink.areas!=='0.000');
    map.classList.toggle('show-location-labels',locationOpacity!=='0.000');
    const symbolScale=ink ? ink.symbolScale : Math.max(1,referenceMarkZoom/k);
    for (const layer of [guideLayer,roads,highlights,nodeLayer,markers]) setDetailValue(layer,'--plate-symbol-scale',symbolScale);
    const level=zoomLaneLevel(k), tier=disclosureTier(k);
    if (ink) {
      dashScale=symbolScale;
      dashExtra=ink.extra;
      setDetailValue(roads,'--dash-extra',ink.extra+'px');
      setDetailValue(roads,'--principal-width',ink.principal+'px');
      setDetailValue(roads,'--paired-width',ink.paired+'px');
      setDetailValue(roads,'--light-width',ink.light+'px');
      setDetailValue(guideLayer,'--guide-weight',ink.guideWeight);
      setDetailValue(markers,'--arrow-tip',ink.tip*12/17+'px');
      setDetailValue(nodeLayer,'--hub-radius',ink.hub+'px');
      setDetailValue(markers,'--arrow-x',ink.arrowX);
      setDetailValue(markers,'--arrow-y',ink.arrowY);
    }
    if (level!==laneLevel || tier!==laneTier) applyLanes(level,tier);
    if (geography.composition) refreshTransportDashes();
  }
  // The hepatocyte plate uses a larger coordinate space than the reference
  // map. Its labels can become useful at lower camera scales.
  const enzymeDetail=ink ? ink.enzyme : plate ? smoothstep(k,.40,.49) : smoothstep(k,.66,.86);
  const layers = ink ? cellLevels : plate ? {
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
  map.classList.toggle('can-inspect-details',k>(geography.composition ? localDetailZoom : plate ? .46 : 1.08));
  const pathways = 1-enzymeDetail;
  setDetailValue(plate?plateLayers.pathwayLayer:map,'--pathway-detail',pathways.toFixed(3));
  map.classList.toggle('can-inspect-pathways',pathways>.15);
  // At wider views, the cycle's guide is too short for the screen-sized title.
  map.classList.toggle('use-straight-pathway-labels',k<.34);
  const screenUnit=(1/k)+'px';
  if (plate) {
    const {pathwayLayer,locationLayer,names,nodeLayer,local}=plateLayers;
    for (const layer of [pathwayLayer,locationLayer]) setDetailValue(layer,'--screen-unit',screenUnit);
    // At these scales both sizes are at their CSS caps. Keep the inherited
    // value constant to avoid recalculating every label on every frame.
    setDetailValue(nodeLayer,'--screen-unit',ink && k>=11/19 && k<=1 ? '1px' : screenUnit);
    setDetailValue(names,'--screen-unit',k<=1?'1px':screenUnit);
    if (ink) setDetailValue(names,'--selected-enzyme-scale',ink.enzymeScale);
    const minFontSize=(geography.composition ? 10.5 : minorMetaboliteScreenSize)/k;
    const fontSize=Math.max(Math.min(minorMetaboliteFontSize,20/k),Math.min(geography.composition ? 55 : 42,minFontSize));
    setDetailValue(nodeLayer,'--minor-metabolite-font-size',fontSize+'px');
    const scale=fontSize/minorMetaboliteFontSize;
    const priorSelected=selectedScale;
    selectedScale=Math.max(fontSize,minFontSize)/minorMetaboliteFontSize;
    if (ink) {
      for (const [band,alpha] of ink.bands.entries()) {
        setDetailValue(local,'--band-'+band,alpha.toFixed(3));
        setDetailValue(local,'--hit-'+band,alpha>.45?'auto':'none');
      }
    }
    setDetailValue(local,'--annotation-scale',scale);
    setDetailValue(local,'--selected-annotation-scale',selectedScale);
    if (geography.composition && (sideLevel!==laneLevel || scale!==sideScale || priorSelected!==selectedScale)) {
      for (const update of sideLevel!==laneLevel ? sideArrows : pairedArrows) update(laneLevel,scale);
      sideLevel=laneLevel;
      sideScale=scale;
    }
  } else {
    setDetailValue(map,'--screen-unit',screenUnit);
    setDetailValue(map,'--annotation-scale',Math.min(1,annotationMaxScale/k));
  }
  setDetailValue(plate?plateLayers.roads:map,'--overview-stroke',overviewStroke);
  if (geography.composition) {
    const district=ink.district;
    map.classList.toggle('show-district',district>.025);
    for (const layer of [plateLayers.roads,plateLayers.nodeLayer,plateLayers.guideLayer]) {
      setDetailValue(layer,'--district-detail',district.toFixed(3));
    }
  }
  const corridorDetail = ink ? ink.corridor : smoothstep(k,.26,.43);
  for (const layer of plate?[plateLayers.roads,plateLayers.nodeLayer,plateLayers.guideLayer]:[map]) {
    setDetailValue(layer,'--corridor-detail',corridorDetail.toFixed(3));
  }
  map.classList.toggle('show-detail-corridors',corridorDetail>.025);
  map.classList.toggle('can-inspect-enzymes',k>(geography.composition ? .65 : plate ? .445 : .75));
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
