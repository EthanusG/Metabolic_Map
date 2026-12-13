import './metabolites.mjs';
import { additionalChemicals, chemicals, coreReactions, coreRoutes, conservation } from './chemistry.mjs';
import * as base from './geography.mjs';

export function equationTerms(location, stoich) {
  return Object.fromEntries(Object.entries(stoich).map(([p,n])=>[p.includes('.')?p:p+'.'+location,n]));
}

export function reaction(name, location, tone, stoich, options={}) {
  const terms=equationTerms(location,stoich);
  for (const p of Object.keys(terms)) {
    const compound=p.split('.')[0];
    if (!(chemicals[compound] || additionalChemicals[compound])) throw new Error(name+' needs '+p);
  }
  if (options.solvent!==false) {
    const balance=conservation(terms);
    for (const [compound,n] of [['h2o',-(balance.O || 0)],['h',2*(balance.O || 0)-(balance.H || 0)]]) {
      if (n) terms[compound+'.'+location]=(terms[compound+'.'+location] || 0)+n;
      if (terms[compound+'.'+location]===0) delete terms[compound+'.'+location];
    }
  }
  const unbalanced=conservation(terms);
  if (Object.keys(unbalanced).length) throw new Error(name+' has an uncancelled balance '+JSON.stringify(unbalanced));
  return {name,short:name,location,tone,terms,direction:'→',regulation:[],...options};
}

export function profile(id,name,source,options={}) {
  const selected=options.core || [];
  const selectedSet=new Set(selected);
  const reactions=Object.fromEntries(selected.map(id=>[id,coreReactions[id]]));
  const streets=Object.fromEntries(selected.map(id=>[id,base.streets[id]]));
  const present=new Set(Object.values(streets).flatMap(street=>[street,...(street.extra || [])].flatMap(({from,to})=>[from,to].filter(Boolean))));
  const nodes=Object.fromEntries([...present].map(id=>[id,{...base.nodes[id]}]));
  const routes=Object.fromEntries(Object.entries(coreRoutes).filter(([,entry])=>
    Object.keys({...coreRoutes[entry.extend]?.steps,...entry.steps}).every(id=>selectedSet.has(id))));
  const hasMatrix=selected.some(id=>coreReactions[id].location==='m');
  const landmarks=base.landmarks.filter(landmark=>landmark.route?routes[landmark.route]:
    selected.length && (!landmark.kind?.includes('matrix') || hasMatrix) &&
    (!['boundary','region ims-region'].includes(landmark.kind) || hasMatrix),
  ).map(landmark=>({...landmark}));
  const geography={
    extent:options.extent || [...base.extent], nodes, streets, landmarks,
    annotations:Object.fromEntries(selected.map(id=>[id,base.annotations[id]])),
    contours:hasMatrix?[
      {d:base.outerMembrane,kind:'outer-shadow'},
      {d:base.outerMembrane,kind:'outer-membrane'},
      {d:base.innerMembrane,kind:'inner-membrane'},
    ]:[],
    regions:hasMatrix?{c:[82,95,1040,1237],m:[1060,358,2159,1219]}:{},
  };
  return {id,name,source,reactions,routes,geography,cytosolicNadhShuttle:null,...options};
}

export const glycolysis = ['gk','pgi','pfk','ald','tpi','gapdh','pgk','pgm','eno','pk'];
export const tca = ['vdac','mpc','pdh','cs','aco','idh','ogdh','scs','sdh','fum','mdh'];
export const oxidativePPP = ['g6pd','pgls','pgd','rpi','prs'];
export const central = [...glycolysis,...tca,'ldh','alt'];

export function place(view, coordinates) {
  for (const [id,[x,y,dx=0,dy=-23,anchor='middle',major=false,label]] of Object.entries(coordinates)) {
    view.geography.nodes[id]={x,y,dx,dy,anchor,major,label};
  }
}

const curve = (a,b,offset=0) => {
  const dx=b.x-a.x, dy=b.y-a.y, length=Math.hypot(dx,dy) || 1;
  const x=-dy*offset/length, y=dx*offset/length;
  return 'M '+a.x+' '+a.y+' C '+[a.x+dx*.31+x,a.y+dy*.31+y,b.x-dx*.31+x,b.y-dy*.31+y,b.x,b.y].join(' ');
};

function lane(view, id, from, to, bend, options) {
  const {junction,ins=[],outs=[],d,caption=[.49,-18],at=.52}=options;
  const nodes=view.geography.nodes;
  if (!nodes[from] || !nodes[to]) throw new Error(id+' misses a node for '+from+' or '+to);
  if (!junction) return {from,to,d:d || curve(nodes[from],nodes[to],bend),caption,at};
  const p={x:junction[0],y:junction[1]};
  const main=curve(nodes[from],p,bend)+' '+curve(p,nodes[to],bend).slice(curve(p,nodes[to],bend).indexOf(' C')+1);
  const extra=[
    ...ins.map(id=>({from:id,d:curve(nodes[id],p,0)})),
    ...outs.map(id=>({to:id,d:curve(p,nodes[id],0)})),
  ];
  return {from,to,d:main,caption,junctions:[junction],extra,at};
}

export function edge(view,id,record,from,to,options={}) {
  const street=lane(view,id,from,to,options.bend || 0,options);
  const {ins=[],outs=[],pairs,aliases='',source=view.source}=options;
  const primary=[from,to,...ins,...outs,...(options.parallel || []).flatMap(([a,b])=>[a,b])];
  for (const poolId of primary) if (!record.terms[poolId]) throw new Error(id+' maps unused '+poolId);
  view.reactions[id]={...record,aliases:[record.aliases,aliases].filter(Boolean).join(' '),source,
    explicitBackbone:true,backbonePairs:pairs || [[from,to],...ins.map(p=>[p,to]),...outs.map(p=>[from,p])],
  };
  if (options.parallel) {
    street.extra=[...(street.extra || []),...options.parallel.map(([a,b,bend=0])=>({
      from:a,to:b,d:curve(view.geography.nodes[a],view.geography.nodes[b],bend),
    }))];
  }
  street.detail=Boolean(options.detail);
  view.geography.streets[id]=street;
  if (options.annotations) view.geography.annotations[id]=options.annotations;
}

export function pathway(view,id,name,from,to,steps,options={}) {
  const {note='',region='Cytosol',tone='shared',cycle=false,landmark,summary=true}=options;
  view.routes[id]={name,from,to,steps,note,region,tone,cycle,summary};
  if (landmark) view.geography.landmarks.push({route:id,text:landmark[2] || name.toUpperCase(),x:landmark[0],y:landmark[1]});
}

export function outline(view,kind,d) {
  const contour={kind,d};
  if (kind==='cell-boundary') view.geography.contours.unshift(contour);
  else view.geography.contours.push(contour);
}

export function region(view,id,bounds,label,x,y,kind='region') {
  view.geography.regions[id]=bounds;
  view.geography.landmarks.push({text:label,x,y,kind});
}

export function changeCore(view,id,changes) {
  view.reactions[id]={...view.reactions[id],...changes};
}

export function roads(view, rows, source) {
  for (const [id,name,location,tone,from,to,formula,options={}] of rows) {
    const terms=Object.fromEntries(formula.trim().split(/\s+/).map(term=>{
      const [pool,n]=term.split(':');
      return [pool,Number(n)];
    }));
    const {reverse,description,short,uncertain,respiratory,aliases,cofactors,url,boundStates,mapOmit,ec,regulation,solvent}=options;
    const record=reaction(name,location,tone,terms,{
      direction:reverse?'⇌':'→',reverse:reverse===true?undefined:reverse,short:short || name,
      description,uncertain,respiratory,cofactors,url,boundStates,mapOmit,ec,regulation:regulation || [],
      ...(solvent===false?{solvent}:{}),
    });
    edge(view,id,record,from,to,{source,aliases,...options});
  }
}

// Authored station positions stay fixed. Adjacent lanes share a tangent
// so a continuous pathway reads as one curve through its station markers.
export function smoothCorridor(view, ids) {
  const streets=view.geography.streets;
  const stations=view.geography.nodes;
  for (const [i,id] of ids.entries()) {
    const street=streets[id];
    if (!street || street.extra?.length || !street.from || !street.to) continue;
    const a=stations[street.from], b=stations[street.to];
    const previous=streets[ids[i-1]], next=streets[ids[i+1]];
    const before=previous?.to===street.from?stations[previous.from]:a;
    const after=next?.from===street.to?stations[next.to]:b;
    const length=Math.hypot(b.x-a.x,b.y-a.y);
    const tangent=(p,q)=> {
      const x=q.x-p.x, y=q.y-p.y;
      const size=Math.hypot(x,y) || 1;
      return [x/size*length*.29,y/size*length*.29];
    };
    const [ux,uy]=tangent(before,b), [vx,vy]=tangent(a,after);
    street.d='M '+a.x+' '+a.y+' C '+[a.x+ux,a.y+uy,b.x-vx,b.y-vy,b.x,b.y].join(' ');
  }
}
