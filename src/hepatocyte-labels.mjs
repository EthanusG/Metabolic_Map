// Only label and branch placements are fitted. All route samples, station
// centers and headings stay in plate coordinates throughout.
import {mappedTerms,pool} from './chemistry.mjs';

export const minorMetaboliteFontSize=17;
export const minorMetaboliteScreenSize=9;
const enzymeFontSize=12;
const branchLayoutScale=minorMetaboliteScreenSize/(.45*minorMetaboliteFontSize);

const short={
  glycogenBranch:'Branching enzyme',glycogenTransfer:'Debranching transferase',glycogenTrim:'Glycogen phosphorylase',
  pepi:'PEP efflux',citOuter:'Citrate passage',gluOuter:'Glu passage',ftcdTransfer:'FTCD · transferase',
  ftcdCyclase:'FTCD · cyclase',methenylCyclohydrolase:'THF cyclohydrolase',mat:'MAT',cbs:'CBS',
  acmsd:'ACMSD',oxoadipateOuter:'2-Oxoadipate',nmnat:'NMNAT',slc25a21:'SLC25A21',aass1:'AASS · reductase',
  aldh7a1:'ALDH7A1',gcdh:'Glutaryl-CoA dehydrogenase',tamm41:'TAMM41',ptpmt1:'PTPMT1',
  carnOuter:'Acylcarnitine',carnReturn:'Carnitine return',odd15Outer:'C₁₅ passage',odd15CACT:'CACT',
  odd15CPT2:'CPT II',odd17Outer:'C₁₇ passage',odd17CACT:'CACT',peroxMyristateRelease:'C₁₄ hydrolysis',
  peroxMyristateOut:'Myristate exit',peroxAcetylRelease:'Hydrolysis',acetateActivation:'Acetate activation',
  cholatemitoOut:'Precursor export',cholateperoxIn:'C₂₇ import',cdcaperoxIn:'C₂₇ import',
  cholateglyCyt:'Glycocholate export',cholatetauCyt:'Taurocholate export',
  cdcaglyCyt:'Glycochenodeoxycholate export',cdcatauCyt:'Taurochenodeoxycholate export',
  pgi:'G6P isomerase',tpi:'Triose-P isomerase',pgm:'PG mutase',rpi:'Ribose-P isomerase',alt:'Alanine transaminase',mpc:'MPC',
};
const small={glu:'Glu',gln:'Gln',asp:'Asp',ser:'Ser',gly:'Gly',akg:'α-KG',ala:'Ala',h2o:'H₂O',
  trx:'Trx (red)',trxox:'Trx (ox)',etf:'ETF (ox)',etfh2:'ETF (red)',mthf:'5,10-Methylene-THF',
  fthf:'10-Formyl-THF',thf:'THF',dhf:'DHF',sam:'SAM',sah:'SAH',glycerol3p:'Glycerol 3-P',
  f6p:'Fructose 6-P',gap:'GAP',pyr:'Pyruvate',rib1p:'Ribose 1-P',ammonium:'NH₄⁺',fum:'Fumarate'};
const badges=new Set('atp adp amp gtp gdp nad nadh nadp nadph fad fadh2'.split(' '));

function index() {
  const cells=new Map();
  function visit(x,y,w,h,add) {
    let cost=0;
    for(let i=Math.floor((x-w/2)/64);i<=Math.floor((x+w/2)/64);i++) {
      for(let j=Math.floor((y-h/2)/64);j<=Math.floor((y+h/2)/64);j++) {
        const key=i*1024+j;
        if(add) {
          if(!cells.has(key)) cells.set(key,[]);
          cells.get(key).push({x,y,w,h,add});
        } else {
          for(const box of cells.get(key)||[]) {
            if(2*Math.abs(x-box.x)<w+box.w && 2*Math.abs(y-box.y)<h+box.h) cost+=box.add;
          }
        }
      }
    }
    return cost;
  }
  return visit;
}

function trace(segment,visit) {
  const coords=segment.d.match(/-?[\d.]+/g).map(Number);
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

export function placeLabels(geo,reactions) {
  const ctx=document.createElement('canvas').getContext('2d');
  const width=(text,size,weight=660)=>{
    ctx.font=weight+' '+size+'px system-ui, sans-serif';
    return ctx.measureText(text).width;
  };
  const visit=index(), roads=[];
  for (const [id,s] of Object.entries(geo.streets)) {
    if (s.representedBy) continue;
    const segments=[s,...s.extra];
    const traces=segments.map(p=>trace(p,visit));
    const reaction=reactions[id];
    const core=new Set(segments.flatMap(p=>[p.from,p.to]).map(k=>geo.nodes[k]?.pool||k));
    const terms=Object.entries(mappedTerms(reaction)).filter(([p])=>!core.has(p)).map(([id,n])=>{
      const p=pool(id),key=p.compartment===reaction.location?p.chemical:id;
      return {key,id,n,name:small[p.chemical]||p.name,chemical:p.chemical};
    });
    for(const state of reaction.boundStates || []) terms.push({...state,key:state.id,chemical:state.id});
    roads.push({id,s,segments,traces,reaction,terms});
  }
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
  roads.sort((a,b)=>a.s.length-b.s.length);
  for(const {id,s,traces,reaction} of roads) {
    s.captionText=short[id]||reaction.short;
    const w=width(s.captionText,enzymeFontSize,610)+12;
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
    const gap=s.paired?(s.forwardInside?1:-1)*(reactions[id].tone==='transport'?4.3:6.5):0;
    for(const {id:species,key,n,name,chemical} of terms) {
      s.names[key]=name;
      const text=(Math.abs(n)>1?Math.abs(n)+'× ':'')+name;
      const w=Math.max(26,width(text,minorMetaboliteFontSize)+(badges.has(chemical)?17:9))*branchLayoutScale;
      const h=24*branchLayoutScale;
      const sign=Math.sign(n);
      let best=Infinity,chosen;
      for(const [i,p] of segments.entries()) {
        const site=n>0 && p.outSite || p.site;
        const target=site?.[0]??.5;
        const side=(n>0 && site?.[4]) || site?.[1] || -Math.sign(s.caption[1]);
        const local=p.toLocal===species||p.fromLocal===species;
        const center=local?(n>0?.96:.04):target;
        for(const dir of [side,-side]) {
          for(let j=0;j<=Math.min(100,Math.ceil(p.length/6));j++) {
            const at=center+Math.ceil(j/2)*(j%2?1:-1)*Math.max(.01,12/p.length);
            if(at<.02 || at>.98 || (!local && Math.min(at,1-at)*p.length<12)) continue;
            const along=sign*22,normal=dir*42;
            const [x,y]=traces[i](at,along,normal+gap);
            const [ox,oy]=traces[i](at,0,gap);
            const anchor=x-ox>26?'start':x-ox< -26?'end':'middle';
            // Reserve space where the enlarged branch first fades into view.
            const scaledX=ox+(x-ox)*branchLayoutScale,cy=oy+(y-oy)*branchLayoutScale;
            const cx=scaledX+(anchor==='middle'?0:anchor==='start'?w/2-4:4-w/2);
            const cost=visit(cx,cy,w,h)+visit((scaledX+ox)/2,(cy+oy)/2,12,14)*.25+
              (site||local?0:3)+(dir===side?0:1)+j*.16;
            if(cost<best) {best=cost;chosen={x,y,cx,cy,scaledX,at,anchor,i,ox,oy};}
            if(cost===0) break;
          }
        }
      }
      const {x,y,cx,cy,scaledX,at,anchor,i,ox,oy}=chosen;
      annotations[key]=[x,y,at,anchor,i];
      visit(cx,cy,w,h,250);
      visit((scaledX+ox)/2,(cy+oy)/2,14,16,12);
      visit(ox,oy,14,14,8);
    }
  }
}
