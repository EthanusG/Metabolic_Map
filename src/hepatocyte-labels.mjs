// Only label and branch placements are fitted. All route samples, station
// centers and headings stay in plate coordinates throughout.
import {mappedTerms,pool} from './chemistry.mjs';

export const minorMetaboliteFontSize=17;
export const minorMetaboliteScreenSize=9;
export const laneOffset=(transport,composition)=>transport ? (composition ? 5.7 : 4.3) : 6.5;
const enzymeFontSize=12;

// Reserve short captions for constrained lanes and small transport labels.
// A combined label in an older plate must never override the preferred name.
const short={
  ogdh:'α-KG dehydrogenase',agpat:'AGPAT',thioSterol:'Thiolase',
  ftcdTransfer:'Formiminotransferase',cbs:'CBS',fasOddRelease17:'FAS',fasOddRelease15:'FAS',
  gapdh:'GAPDH',mpc:'MPC',cps1:'CPS I',dhodh:'DHODH',kinase_dadp:'NDP kinase',
  bckdh_val:'BCKDH',bckdh_leu:'BCKDH',bckdh_ile:'BCKDH',kbBckdh:'BCKDH',
  pcyt1:'PCYT1',pcyt2:'PCYT2',ptpmt1:'PTPMT1',
  cholater1:'AKR1D1',cholater2:'AKR1C4',cdcar1:'AKR1D1',cdcar2:'AKR1C4',
  p5cCyclization:'P5C formation',mmsaInterconversion:'MMSA S → R',
  pepi:'PEP efflux',pepo:'PEP passage',citOuter:'Citrate passage',gluOuter:'Glu passage',
  oxoadipateOuter:'2-Oxoadipate passage',carnOuter:'Acylcarnitine passage',carnReturn:'Carnitine return',
  odd15Outer:'C₁₅ passage',odd17Outer:'C₁₇ passage',peroxMyristateRelease:'C₁₄ hydrolysis',
  peroxMyristateOut:'Myristate exit',peroxAcetylRelease:'Acetyl-CoA hydrolysis',
  cholatemitoOut:'Precursor export',cholateperoxIn:'C₂₇ import',cdcaperoxIn:'C₂₇ import',
  cholateglyCyt:'Glycocholate export',cholatetauCyt:'Taurocholate export',
  cdcaglyCyt:'Glycochenodeoxycholate export',cdcatauCyt:'Taurochenodeoxycholate export',
};
const small={glu:'Glu',gln:'Gln',asp:'Asp',ser:'Ser',gly:'Gly',akg:'α-KG',ala:'Ala',h2o:'H₂O',
  trx:'Trx (red)',trxox:'Trx (ox)',etf:'ETF (ox)',etfh2:'ETF (red)',mthf:'5,10-Methylene-THF',
  fthf:'10-Formyl-THF',thf:'THF',dhf:'DHF',sam:'SAM',sah:'SAH',glycerol3p:'Glycerol 3-P',
  f6p:'Fructose 6-P',gap:'GAP',pyr:'Pyruvate',rib1p:'Ribose 1-P',ammonium:'NH₄⁺',fum:'Fumarate'};
const badges=new Set('atp adp amp gtp gdp nad nadh nadp nadph fad fadh2'.split(' '));

// Short map captions for selections whose complete itinerary names
// include variants, products or explanations already in Directions.
const routeCaptions={
  unsaturatedMono:'Oleate β-oxidation',unsaturatedPoly:'Linoleate β-oxidation',
  prolineOxidation:'Proline degradation',oddEntry:'Odd-chain acyl import',
  oddBeta:'C₁₇ β-oxidation',oddBeta15:'C₁₅ β-oxidation',
  peroxisomalProducts:'Peroxisomal product recovery',
  phosphatidylethanolamine:'PE synthesis via CDP-ethanolamine',
  phosphatidylserine:'PS and mitochondrial PE synthesis',
  phosphatidylserineFromPE:'PS synthesis from PE',cardiolipin:'PG and cardiolipin synthesis',
  aspartateShunt:'Aspartate–|argininosuccinate|shunt',
  nitrogenDisposal:'Nitrogen disposal via urea',glycerolEntry:'Glycerol uptake and utilization',
  liverAlanine:'Alanine transamination',gluconeogenesisMalate:'Gluconeogenesis via malate',
  guanineNucleotide:'Guanine nucleotide synthesis',pyrimidinePhosphorylation:'Pyrimidine phosphorylation',
  nucleotideReduction:'Ribonucleotide reduction',taurineBile:'Taurine supply to bile',
  pterinTurnover:'Phenylalanine hydroxylation and BH₄ recycling',
  palmitateOxidation:'Palmitate uptake and β-oxidation',
};
export function routeCaption(id,name) {
  const caption=(routeCaptions[id] || name).replace(/[a-z]/g,c=>c.toUpperCase());
  if (caption.includes('|')) return caption;
  const lines=[];
  for (const word of caption.split(' ')) {
    if (!lines.length || lines.at(-1).length+word.length>=20) lines.push(word);
    else lines[lines.length-1]+=' '+word;
  }
  return lines.join('|');
}

// Use the same continuous edge constraint for framing and drawing.
export function headingX({landmark:{x},bounds},k,extent) {
  return Math.max(extent[0]-bounds.left/k,Math.min(x,extent[2]-bounds.right/k));
}

function index() {
  const cells=new Map();
  function visit(x,y,w,h,add,owner) {
    let cost=0;
    for(let i=Math.floor((x-w/2)/64);i<=Math.floor((x+w/2)/64);i++) {
      for(let j=Math.floor((y-h/2)/64);j<=Math.floor((y+h/2)/64);j++) {
        const key=i*1024+j;
        if(add) {
          if(!cells.has(key)) cells.set(key,[]);
          cells.get(key).push({x,y,w,h,add,owner});
        } else {
          for(const box of cells.get(key)||[]) {
            if(owner && box.owner===owner) continue;
            if(2*Math.abs(x-box.x)<w+box.w && 2*Math.abs(y-box.y)<h+box.h) cost+=box.add;
          }
        }
      }
    }
    return cost;
  }
  return visit;
}

function trace(segment,visit,measure) {
  // Use samples of the line itself, never its off-curve control handles.
  const coords=measure?.(segment.d).coords ?? segment.d.match(/-?[\d.]+/g).map(Number);
  let length=0;
  const points=[];
  for(let i=0;i<coords.length;i+=2) {
    const x=coords[i],y=coords[i+1],last=points.at(-1);
    if(last) {
      const dx=x-last.x,dy=y-last.y,step=Math.hypot(dx,dy);
      if(!step) continue;
      length+=step;
      last.ux=dx/step;
      last.uy=dy/step;
      for(let j=0;j<step;j+=10) visit(last.x+j*last.ux,last.y+j*last.uy,12,12,5);
    }
    points.push({x,y,length});
  }
  return (fraction,along,normal)=>{
    const d=fraction*length;
    let a=0,b=points.length-1;
    while(b-a>1) {
      const mid=(a+b)>>1;
      if(points[mid].length<=d) a=mid; else b=mid;
    }
    const p=points[a],step=d-p.length+along;
    return [p.x+step*p.ux-normal*p.uy,p.y+step*p.uy+normal*p.ux];
  };
}

// Convert the actual on-screen type box into the least camera scale at
// which it clears the overview roads. Sample once when building the map.
// Station dots have a larger safety margin than shafts. Short and long
// titles are tested independently, at the same fixed anchor.
export function overviewClearance(geo) {
  const layers=new Map();
  for (const s of [...Object.values(geo.streets),...geo.guides]) {
    if (s.representedBy) continue;
    const key=geo.disclosure.groupOf(s);
    if (!layers.has(key)) layers.set(key,{points:[],stations:new Set()});
    const {points,stations}=layers.get(key);
    const mark=(x,y)=>points.push(x,y,s.paired ? 1.72 : 1.15,37.45);
    for (const part of [s,...s.extra||[]]) {
      trace(part,mark,geo.measure);
      if (part.from) stations.add(part.from);
      if (part.to) stations.add(part.to);
    }
  }
  for (const {points,stations} of layers.values()) {
    for (const id of stations) {
      const n=geo.nodes[id];
      points.push(n.x,n.y,n.major ? 3.3 : 2.7,(n.major ? 9.2 : 7.2)*7.7);
    }
  }
  function scaleFor(points,x,y,{left,right,top,bottom},limit) {
    let k=0;
    // The anchor can be outside the text (a name beside its dot). A
    // sample blocks that label only while its projected x and y ranges
    // overlap at the *same* zoom. In particular, ignore the station and
    // shafts heading away from the label, including axial approaches.
    top+=.85;
    bottom-=.85;
    for (let i=0;i<points.length;i+=4) {
      const dx=points[i]-x,dy=points[i+1]-y,px=points[i+2],cap=points[i+3];
      const w=dx<0 ? -left : right, h=dy<0 ? -top : bottom;
      const u=Math.abs(dx),v=Math.abs(dy);
      const nearX=dx<0 ? -right : left, nearY=dy<0 ? -bottom : top;
      if (w < -px || h < -px || u===0 && nearX>px || v===0 && nearY>px) continue;
      const end=Math.min(u ? (w+px)/u : Infinity, v ? (h+px)/v : Infinity,
        u>cap ? w/(u-cap) : Infinity, v>cap ? h/(v-cap) : Infinity);
      if (end<=k) continue;
      const start=Math.max(nearX/(u+cap),nearY/(v+cap),
        nearX>px ? (nearX-px)/u : 0, nearY>px ? (nearY-px)/v : 0);
      if (start<=end && start<limit) k=end;
    }
    return k;
  }
  // A search or itinerary can open an individual family early. Store
  // just its conflicting headings, so a selection never remeasures type.
  return item=>{
    const {x,y,minimumZoom,station}=item.landmark;
    const limit=station ? .145 : .79;
    item.min=minimumZoom || 0;
    const base=layers.get(undefined).points;
    item.min=Math.max(item.min,scaleFor(base,x,y,item.bounds,limit));
    item.conflicts=[];
    for (const [key,{points}] of layers) {
      if (!key) continue;
      const k=scaleFor(points,x,y,item.bounds,limit);
      if (k>item.min) item.conflicts.push([key,k]);
    }
  };
}

// The route camera uses the same footprints even when a label is not
// currently mounted. Each returned box is in atlas coordinates.
export function captionSize(n,k) {
  return n.major ? Math.max(19,Math.min(61,11/k))
    : Math.max(minorMetaboliteFontSize,Math.min(55,10.5/k));
}

export function stationBounds(n,k) {
  const label=n.overviewBox;
  if (label && k<.145) {
    return [label.x+label.left/k,label.y+label.top/k,label.x+label.right/k,label.y+label.bottom/k];
  }
  if (k<(n.major ? .129 : .182)) return;
  const size=captionSize(n,k), half=size*n.captionEm[k<.43 ? 0 : 1]/2;
  const dx=parseFloat(n.dx), offset=Math.max(n.labelOffsetFloor,size);
  const x=n.x+dx*offset+Math.sign(dx)*half, y=n.y+(parseFloat(n.dy)-.35)*offset;
  return [x-half,y-size*.65,x+half,y+size*.65];
}

// Keep the near edge of a pool name at a fixed distance in em from
// its station. Check both the broadest visible footprint and detail,
// including paired lanes, repeat guides and fixed-size pathway headings.
function fitCellNames(geo,visit,width) {
  // Check the largest intermediate labels, the first frame with the long
  // names and the close view separately. Otherwise a placement above a
  // vertical lane can interrupt the same line at every magnification.
  const frames=[.14,.19,.21,.245,.32,.43,.8].map(k=>({k,labels:index()}));
  const lines=index();
  for (const {route,text,x,y,align,minimumZoom} of geo.landmarks) {
    if (!route) continue;
    const rows=text.split('|');
    const w=Math.max(...rows.map(line=>width(line,11,720)+line.length*1.35));
    for (const {k,labels} of frames) if (k<.79 && k>=minimumZoom) {
      const dx=align==='start'?1:align==='end'?-1:0;
      labels(x+dx*w/(2*k),y,(w+5)/k,(rows.length*11.5+4)/k,500);
    }
  }
  const byName=[];
  for (const [id,n] of Object.entries(geo.nodes)) {
    n.labelOffsetFloor=n.hub ? 28 : 22;
    const margin=n.hub ? 42 : 30;
    visit(n.x,n.y,margin,margin,120);
    const name=n.label || pool(n.pool || id).name;
    const samples=frames.map(({k,labels})=>{
      const size=captionSize(n,k);
      const title=k<.43 && n.shortLabel ? n.shortLabel : name;
      const w=width(title,size,620)+size*.28;
      const symbol=Math.max(26,10/Math.max(k,.19));
      labels(n.x,n.y,symbol,symbol,200);
      return {size,w,labels};
    });
    // Use the same measured captions for route framing, even when the
    // station is currently outside the mounted viewport.
    n.captionEm=[samples[0],samples.at(-1)].map(s=>s.w/s.size);
    byName.push({n,samples});
  }
  const add=(x,y)=>lines(x,y,10,10,1);
  for (const s of Object.values(geo.streets)) {
    if (!s.representedBy) for (const p of [s,...s.extra]) trace(p,add,geo.measure);
  }
  for (const p of geo.guides) trace(p,(x,y)=>{
    add(x,y);
    visit(x,y,10,10,4);
  },geo.measure);
  // Give long names first use of the free strip beside a chain.
  byName.sort((a,b)=>Number(!!b.n.nameOffset)-Number(!!a.n.nameOffset) ||
    Number(b.n.major)-Number(a.n.major) || b.samples[0].w-a.samples[0].w);
  const choices=[[0,-.94],[0,1.62],[1.03,.35],[-1.03,.35],
    [.65,-.83],[-.65,-.83],[.65,1.53],[-.65,1.53],
    [1,-.49],[-1,-.49],[1,1.19],[-1,1.19],
    [0,-1.34],[0,2.04],[1.12,-1],[-1.12,-1],[1.12,1.7],[-1.12,1.7],
    [.59,-1.47],[-.59,-1.47],[.59,2.17],[-.59,2.17]];
  for (const {n,samples} of byName) {
    let best=Infinity,pick;
    for (const [dx,dy] of n.nameOffset ? [n.nameOffset] : choices) {
      const side=Math.sign(dx);
      let cost=0;
      const boxes=[];
      for (const {size,w,labels} of samples) {
        const distance=Math.max(size,n.labelOffsetFloor);
        const x=n.x+dx*distance+side*w/2, y=n.y+(dy-.35)*distance;
        const box=[x,y,w,1.26*size];
        boxes.push(box);
        cost+=labels(...box)+lines(x,y,w-size*.14,size)*55/size;
        if (cost>=best) break;
      }
      if (cost<best) {
        best=cost;
        pick={dx,dy,anchor:side>0?'start':side<0?'end':'middle',boxes};
      }
      if (!cost) break;
    }
    n.dx=pick.dx+'em';
    n.dy=pick.dy+'em';
    n.anchor=pick.anchor;
    for (const [i,box] of pick.boxes.entries()) frames[i].labels(...box,500);
    visit(...pick.boxes.at(-1),150);
  }
}

// At a membrane port the attachment alone is ambiguous. Fit the label
// on the side of its own pool, including the small footprint when zoomed in.
// The ER illustration is a projected network. Its glucose pocket has the
// dedicated lumen used for the biochemical location test.
function compartmentTest(geo,ctx) {
  const regions=Object.fromEntries(geo.contours.map(c=>[c.compartment,new Path2D(c.d)]));
  return (side,x,y)=>{
    const hit=id=>ctx.isPointInPath(regions[id],x,y);
    switch (side) {
      case 'b': return !hit('cell') && !hit('canaliculus');
      case 'c': return hit('cell') && !hit('outerMito') && !hit('peroxisome') &&
        !hit('lysosome') && !hit('droplet') && !hit('erGlucose');
      case 'i': return hit('outerMito') && !hit('innerMito');
      case 'm': return hit('innerMito');
      case 'd': return hit('droplet');
      case 'er': return hit('erGlucose');
      default: return true;
    }
  };
}

function interfaceCost(geo,ctx) {
  const within=compartmentTest(geo,ctx);
  return (side,x,y,ox,oy)=>{
    let cost=0;
    for (const scale of [1,.44]) {
      const cx=ox+(x-ox)*scale,cy=oy+(y-oy)*scale;
      if (!within(side,cx,cy)) cost+=90;
      else if (!within(side,cx-13,cy) || !within(side,cx+13,cy) ||
        !within(side,cx,cy-13) || !within(side,cx,cy+13)) cost+=12;
    }
    return cost;
  };
}

// Intermediate scales keep type roughly constant on screen. Test the whole
// footprint, including the carrier badge, before choosing a takeoff. The
// original full-detail fit and authored branch sites retain precedence.
function intermediateFrames(geo,scales,width) {
  return scales.map(k=>{
    const boxes=index();
    for (const n of Object.values(geo.nodes)) {
      const [l,t,r,b]=stationBounds(n,k);
      boxes((l+r)/2,(t+b)/2,r-l,b-t,1);
      const d=n.hub ? 42 : 23;
      boxes(n.x,n.y,d,d,1);
    }
    for (const h of geo.landmarks) {
      if (!h.route) continue;
      const lines=h.text.split('|');
      const w=(Math.max(...lines.map(l=>width(l,11,720)+l.length*.8))+4)/k;
      const dx=h.align==='start' ? w/2 : h.align==='end' ? -w/2 : 0;
      boxes(h.x+dx,h.y,w,lines.length*12/k,1);
    }
    return {k,boxes,scale:Math.max(1,10.5/(k*minorMetaboliteFontSize))};
  });
}

function intermediateSpace(geo,width,roads) {
  const frames=intermediateFrames(geo,[.291,.381,.465,.555],width);
  return ({x,y,ox,oy,anchor},w,h,reserve=false)=>{
    let cost=0;
    for (const {boxes,scale} of frames) {
      const cx=ox+(x-ox+(anchor==='middle'?0:anchor==='start'?w/2-4:4-w/2))*scale;
      const cy=oy+(y-oy)*scale;
      const box=[cx,cy,w*scale,h*scale];
      if (reserve) {
        boxes(...box,1);
        boxes((cx+ox)/2,(cy+oy)/2,10,10,1);
      } else {
        if (boxes(...box)) cost+=3;
        if (roads(...box)) cost+=2;
        if (boxes((ox+cx)/2,(oy+cy)/2,10,10)) cost+=1;
      }
    }
    return cost;
  };
}

// A participant may enter only after its label clears neighboring text and
// shafts at all subsequent scales. Use actual type bounds and the attachment
// on the current signed lane. A nucleotide or redox pair enters together.
export const participantBands=[.252,.262,.272,.285,.30,.335,.355,.395,.431,.466,.505,.545,.581,.618];
export function placeParticipants(geo,labels,levels) {
  const ctx=document.createElement('canvas').getContext('2d');
  const width=(name,size,weight)=>{
    ctx.font=weight+' '+size+'px system-ui,sans-serif';
    return ctx.measureText(name).width;
  };
  const within=compartmentTest(geo,ctx);
  const frames=intermediateFrames(geo,participantBands.slice(0,-1),width);
  const roads=index();
  for (const s of Object.values(geo.streets)) {
    if (!s.representedBy) for (const p of [s,...s.extra]) trace(p,roads,geo.measure);
  }
  for (const p of geo.guides) trace(p,roads,geo.measure);
  // Carrier capsules have rounded ends. A diagonal shaft grazing the
  // corner of the bounding rectangle can still clear the visible badge.
  function onRoad([x,y,w,h],badge) {
    return badge ? roads(x,y,w-h*.41,h) || roads(x,y,w,h*.72) : roads(x,y,w,h);
  }
  const groups=new Map();
  for (const label of labels) {
    if (!groups.has(label.group)) groups.set(label.group,[]);
    groups.get(label.group).push(label);
  }
  const ordered=[...groups.values()].sort((a,b)=>b[0].priority-a[0].priority);
  for (const group of ordered) {
    // Reveal carrier pairs first. Let substrates and products enter
    // next, followed by the ubiquitous water and proton annotations.
    const first=group[0].earliest;
    let band=first;
    for (let j=frames.length-1;j>=first;j--) {
      const {k,scale,boxes}=frames[j];
      const level=levels.findLastIndex(z=>k>=z);
      const batch=group.map(l=>l.at(level,scale));
      if (batch.some(({box,stem},i)=>boxes(...box) || onRoad(box,group[i].badge) ||
        !within(group[i].compartment,box[0],box[1]) ||
        boxes(...stem) || batch.slice(0,i).some(({box:b})=>
          Math.abs(b[0]-box[0])*2<b[2]+box[2] && Math.abs(b[1]-box[1])*2<b[3]+box[3]))) {
        band=j+1;
        break;
      }
      for (const {box,stem} of batch) {
        boxes(...box,1);
        boxes(...stem,1);
      }
    }
    for (const {el} of group) {
      el.dataset.band=band;
      el.style.setProperty('--local-detail','var(--band-'+band+',1)');
      el.style.setProperty('--local-interaction','var(--hit-'+band+',none)');
    }
  }
}

export function placeLabels(geo,reactions) {
  const ctx=document.createElement('canvas').getContext('2d');
  const width=(text,size,weight=660)=>{
    ctx.font=weight+' '+size+'px system-ui, sans-serif';
    return ctx.measureText(text).width;
  };
  const branchLayoutScale=geo.composition ? 1 : minorMetaboliteScreenSize/(.45*minorMetaboliteFontSize);
  const visit=index(), roads=[];
  // A gap in the lower shaft can be wider than the overpassing ink.
  // Keep secondary takeoffs clear of that interval on either road.
  const crossing=geo.composition && index();
  const atInterface=geo.composition && interfaceCost(geo,ctx);
  for (const [id,s] of Object.entries(geo.streets)) {
    if (s.representedBy) continue;
    const segments=[s,...s.extra];
    const add=crossing ? (x,y,w,h,weight)=>{
      visit(x,y,w,h,weight);
      crossing(x,y,w,h,1,id);
    } : visit;
    const traces=segments.map(p=>trace(p,add,geo.measure));
    const reaction=reactions[id];
    const core=new Set(segments.flatMap(p=>[p.from,p.to]).map(k=>geo.nodes[k]?.pool||k));
    const terms=Object.entries(mappedTerms(reaction)).filter(([p])=>!core.has(p)).map(([id,n])=>{
      const p=pool(id),key=p.compartment===reaction.location?p.chemical:id;
      const side=atInterface && (p.compartment!==reaction.location || p.compartment==='d') ? p.compartment : null;
      return {key,id,n,name:small[p.chemical]||p.name,chemical:p.chemical,side};
    });
    for(const state of reaction.boundStates || []) terms.push({...state,key:state.id,chemical:state.id});
    roads.push({id,s,segments,traces,reaction,terms});
  }
  if (geo.composition) {
    for (const p of geo.guides) trace(p,(x,y)=>crossing(x,y,12,12,1),geo.measure);
    fitCellNames(geo,visit,width);
  }
  else fitPrintNames(geo,visit,width);
  const preview=geo.composition && intermediateSpace(geo,width,crossing);
  roads.sort((a,b)=>a.s.length-b.s.length);
  for(const {id,s,traces,reaction} of roads) {
    s.captionText=short[id] || reaction.name;
    const w=width(s.captionText,geo.composition ? 13 : enzymeFontSize,610)+12;
    const preferred=s.site?.[1]>0?-1:1;
    const size=s.paired?23:17;
    const placements=s.captionPlacement ? [s.captionPlacement]
      : [.5,.38,.62,.25,.75,.15,.85].flatMap(fraction=>[[fraction,preferred*size],[fraction,-preferred*size]]);
    const half=Math.min(.49,w/(2*s.length));
    let best=Infinity,boxes;
    for(const [fraction,offset] of placements) {
      if(fraction<half || fraction>1-half) continue;
      const samples=[];
      let cost=0;
      for(let x=-w/2+4;x<w/2;x+=9) {
        const box=[...traces[0](fraction+x/s.length,0,offset),12,19];
        cost+=visit(...box);
        samples.push(box);
      }
      if(cost<best) {best=cost;s.caption=[fraction,offset];boxes=samples;}
      if(!best) break;
    }
    for(const box of boxes||[]) visit(...box,70);
  }
  for(const {id,s,segments,traces,terms} of roads) {
    const annotations=geo.annotations[id]={};
    s.names={};
    const gap=s.paired?(s.forwardInside?1:-1)*laneOffset(reactions[id].tone==='transport',geo.composition):0;
    if (preview && terms.length<=3) terms.sort((a,b)=>Number(badges.has(b.chemical))-Number(badges.has(a.chemical)));
    for(const {id:species,key,n,name,chemical,side:face} of terms) {
      s.names[key]=name;
      const text=(Math.abs(n)>1?Math.abs(n)+'× ':'')+name;
      const w=Math.max(26,width(text,minorMetaboliteFontSize)+(badges.has(chemical)?17:9))*branchLayoutScale;
      const h=24*branchLayoutScale;
      const sign=Math.sign(n);
      let best=Infinity,chosen;
      // A short, crowded reversible step may need a shared takeoff for
      // a redox pair. The fraction belongs to one specific drawn arm.
      const fixed=geo.composition && segments.find(p=>p.branchSites?.[key]);
      for(const [i,p] of segments.entries()) {
        if (fixed && fixed!==p) continue;
        const site=fixed ? p.branchSites[key] : n>0 && p.outSite || p.site;
        const target=site?.[0]??.5;
        const side=(n>0 && site?.[4]) || site?.[1] || -Math.sign(s.caption[1]);
        const local=p.toLocal===species||p.fromLocal===species;
        const center=local?(n>0?.96:.04):target;
        const steps=fixed ? 0 : Math.min(100,Math.ceil(p.length/6));
        for(const dir of fixed ? [side] : [side,-side]) {
          for(let j=0;j<=steps;j++) {
            const at=center+Math.ceil(j/2)*(j%2?1:-1)*Math.max(.01,12/p.length);
            if(at<.02 || at>.98 || (!local && Math.min(at,1-at)*p.length<12)) continue;
            const opposite=geo.composition && dir*gap<0;
            // The paired shaft stays put when the branch contracts. Allow
            // for its full width between the origin and the carrier badge.
            const reach=(fixed && site[2]) || (opposite ? 54 : 42);
            const along=sign*((fixed && site[3]) || 22),normal=dir*reach;
            const [x,y]=traces[i](at,along,normal+gap);
            const [ox,oy]=traces[i](at,0,gap);
            const anchor=x-ox>26?'start':x-ox< -26?'end':'middle';
            // Reserve space where the enlarged branch first fades into view.
            const scaledX=ox+(x-ox)*branchLayoutScale,cy=oy+(y-oy)*branchLayoutScale;
            const cx=scaledX+(anchor==='middle'?0:anchor==='start'?w/2-4:4-w/2);
            const underpass=crossing && crossing(ox,oy,60,60,0,id);
            // Prefer an inked dash for the attachment, even at maximum zoom.
            const phase=(at*p.length+(p.from ? 3 : 0))%16;
            const space=geo.composition && reactions[id].tone==='transport' && phase>10;
            let cost=(underpass ? 1100 : 0)+(opposite ? 2 : 0)+(space ? 1.4 : 0)+
              visit(cx,cy,w,h)+visit((scaledX+ox)/2,(cy+oy)/2,12,14)*.25+
              (site||local?0:3)+(dir===side?0:1)+j*.16;
            if (face && cost<best) cost+=atInterface(face,cx,cy,ox,oy);
            if (cost>=best) continue;
            const candidate={x,y,cx,cy,scaledX,at,anchor,i,ox,oy};
            if (preview && !fixed && terms.length<=3) cost+=preview(candidate,w,h)*.57;
            if(cost<best) {best=cost;chosen=candidate;}
            if(cost===0) break;
          }
        }
      }
      if (!chosen) throw new Error('Invalid annotation site for '+id+' '+key);
      const {x,y,cx,cy,scaledX,at,anchor,i,ox,oy}=chosen;
      annotations[key]=[x,y,at,anchor,i];
      if (preview) preview(chosen,w,h,true);
      visit(cx,cy,w,h,250);
      visit((scaledX+ox)/2,(cy+oy)/2,14,16,12);
      visit(ox,oy,14,14,8);
    }
  }
}

function fitPrintNames(geo,visit,width) {
  const primaryLabels=index();
  for(const n of Object.values(geo.nodes)) {
    visit(n.x,n.y,30,30,100);
    primaryLabels(n.x,n.y,24,24,35);
  }
  const primaryStations=Object.entries(geo.nodes).sort(([,a],[,b])=>Number(b.major)-Number(a.major));
  for(const [id,n] of primaryStations) {
    const name=n.label || pool(n.pool || id).name;
    const w=width(name,n.major?19:minorMetaboliteFontSize,620)+9;
    // These labels also need room at the wider view, where the stylesheet
    // keeps the primary names at a readable screen size.
    const wideSize=(n.major?10:minorMetaboliteScreenSize)/.245;
    const wideWidth=width(name,wideSize,620)+14;
    const wideHeight=wideSize*1.35;
    // Keep the near edge of every caption by its station. The source plate
    // also has print-only placements that were moved much farther away.
    const choices=[[0,-24,'middle'],[0,32,'middle'],[22,6,'start'],[-22,6,'end'],
      [19,-14,'start'],[-19,-14,'end'],[19,24,'start'],[-19,24,'end'],
      [28,-8,'start'],[-28,-8,'end'],[28,18,'start'],[-28,18,'end'],
      [0,-34,'middle'],[0,40,'middle'],[26,-20,'start'],[-26,-20,'end'],[26,30,'start'],[-26,30,'end']];
    if(Math.hypot(n.dx,n.dy-6)<=32) choices.unshift([n.dx,n.dy,n.anchor]);
    let best=Infinity,pick;
    for(const [dx,dy,anchor] of choices) {
      const side=anchor==='middle'?0:anchor==='start'?1:-1;
      const x=n.x+dx+side*w/2,y=n.y+dy-6;
      const wideX=n.x+dx+side*wideWidth/2,wideY=n.y+dy-wideSize*.4;
      const cost=visit(x,y,w,26)+primaryLabels(wideX,wideY,wideWidth,wideHeight);
      if(cost<best) {best=cost;pick={x,y,dx,dy,anchor,wideX,wideY};}
      if(!cost) break;
    }
    Object.assign(n,{dx:pick.dx,dy:pick.dy,anchor:pick.anchor});
    visit(pick.x,pick.y,w,26,100);
    primaryLabels(pick.wideX,pick.wideY,wideWidth,wideHeight,500);
  }
}
