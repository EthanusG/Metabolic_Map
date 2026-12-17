import { cellContext, equation, mappedTerms, pool, reactions, routes, sumSteps } from './chemistry.mjs';

const ledgerSpecies = new Set(['atp','adp','amp','gtp','gdp','nad','nadh','nadp','nadph']);
const otherCarriers = new Set(['q','qh2','etf','etfh2','cytOx','cytRed','trx','trxox','gssg','gsh',
  'ctp','cdp','cmp','utp','udp','ump','gmp','datp','dadp','dgtp','dgdp','dctp','dcdp','dttp','dtdp']);
const equivalent = { atp:2, adp:1, gtp:1 };
const shuttleYields = new Map([['glycerol-3-phosphate',1.5],['malate-aspartate',2.5]]);

export const signedAmount = n => n>0?'+'+n:String(n).replace('-','−');

export function formatATP([min,max]) {
  if (min===max) return signedAmount(min);
  return signedAmount(min)+' to '+signedAmount(max);
}

export function summarizeRoute(steps, {cytosolicNadhShuttle, respiratoryCredit=true}=cellContext) {
  const terms=sumSteps(steps);
  const ids=Object.keys(steps);
  // The standalone teaching prototype uses bound FAD as a display convention.
  // The integrated model reports actual terminal carriers, irrespective of zoom.
  const integrated=ids.some(id=>reactions[id].routing);
  const fullTerms=integrated || ids.some(id=>reactions[id].respiratory);
  const displayedTerms=fullTerms?terms:sumSteps(steps,mappedTerms);
  const participants=Object.entries(displayedTerms).map(([id,n])=>({ ...pool(id), n }));
  const boundStates=fullTerms?[]:Object.entries(steps).flatMap(([id,count])=>
    (reactions[id].boundStates || []).map(state=>({...state,n:state.n*count})),
  );
  const ledger=participants.filter(({chemical})=>ledgerSpecies.has(chemical) ||
    integrated && otherCarriers.has(chemical));
  for (const {name,n} of boundStates.filter(({n})=>n>0)) ledger.push({name,n,location:'Enzyme-bound'});

  // Net reduced pairs, once only. ETF → Q is a transfer, SDH-bound flavin
  // is internal, and peroxisomal oxidases reduce oxygen directly.
  // Count energy-transferring nucleotide conversions. ADP used to make
  // dADP, or AMP released by purine synthesis, is not ATP turnover.
  const direct=integrated?ids.reduce((total,id)=>{
    const delta={};
    for (const [p,n] of Object.entries(reactions[id].terms)) {
      const key=pool(p).chemical;
      delta[key]=(delta[key] || 0)+n;
    }
    const {atp=0,adp=0,amp=0,gtp=0,gdp=0}=delta;
    const adenylate=atp+adp+amp===0?atp-amp:0;
    return total+steps[id]*(adenylate+(gtp+gdp===0?gtp:0));
  },0):participants.reduce((total,{chemical,n})=>total+n*(equivalent[chemical] || 0),0);
  const pumps=integrated?(steps.complex1 || steps.complex3 || steps.complex4):fullTerms;
  const estimate=respiratoryCredit && (!integrated || (!pumps && !steps.atpSynthase));
  // Existing cell contexts encode bound flavin directly. Only the hepatic
  // register guarantees explicit terminal ETF and Q for every modeled turn.
  const reducedPairs=integrated?(terms['qh2.q'] || 0)+(terms['etfh2.m'] || 0):
    fullTerms?0:ids.reduce((total,id)=>{
      const r=reactions[id];
      const bound=(r.boundStates || []).filter(state=>state.id==='fadh2').reduce((n,state)=>n+state.n,0);
      return total+(r.location==='g'?0:bound*steps[id]);
    },0);
  const matrix=2.5*(terms['nadh.m'] || 0)+1.5*reducedPairs;
  const legacyQuinone=!integrated && steps.gpdM?1.5*(terms['qh2.q'] || 0):0;
  // Explicit transfers already change the compartment-specific net.
  // One exchanger or one GPD2 event cannot price the *remaining* NADH.
  const shuttle=shuttleYields.get(integrated ? cytosolicNadhShuttle :
    steps.aspartateCarrier?'malate-aspartate':steps.gpdM?'glycerol-3-phosphate':cytosolicNadhShuttle);
  const yields=shuttle?[shuttle,shuttle]:[...shuttleYields.values()];
  let cytosolic=terms['nadh.c'] || 0, transferred=0;
  if (integrated && cytosolic<0) {
    // A complete shuttle on supplied NADH transfers a reducing pair
    // without generating one. Offset only copies evident in every leg.
    for (const [name,rate] of [['malateAspartate',2.5],['glycerolShuttle',1.5]]) {
      const legs=routes[name]?.steps;
      if (!legs) continue;
      const copies=Math.max(0,Math.min(-cytosolic,...Object.entries(legs).map(([id,n])=>
        Math.floor((steps[id] || 0)/n))));
      transferred+=rate*copies;
      cytosolic+=copies;
    }
  }
  const atpEquivalent=pumps && !steps.atpSynthase?null:
    yields.map(y=>direct+legacyQuinone+(estimate?matrix-transferred+y*cytosolic:0)).sort((a,b)=>a-b);
  const qualified=ids.filter(id=>reactions[id].uncertain);
  const blocked=qualified.some(id=>reactions[id].routing?.eligibility!=='qualified-net')
    || ids.some(id=>reactions[id].symbolic);
  const locate=new Set(participants.map(({compartment})=>compartment)).size>1;
  return {
    terms,ledger,qualified,directATP:blocked?null:direct,stepCount:ids.length,atpEquivalent:blocked?null:atpEquivalent,
    netEquation:blocked?null:equation(displayedTerms,'→',locate,boundStates),
  };
}
