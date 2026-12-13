import { cellContext, equation, mappedTerms, pool, reactions, sumSteps } from './chemistry.mjs';

const ledgerSpecies = new Set(['atp','adp','amp','gtp','gdp','nad','nadh','nadp','nadph']);
const equivalent = { atp:2, adp:1, gtp:1 };
const shuttleYields = new Map([['glycerol-3-phosphate',1.5],['malate-aspartate',2.5]]);

export const signedAmount = n => n>0?'+'+n:String(n).replace('-','−');

export function formatATP([min,max]) {
  if (min===max) return signedAmount(min);
  return min>0?'+'+min+'–'+max:signedAmount(min)+' to '+signedAmount(max);
}

export function summarizeRoute(steps, {cytosolicNadhShuttle, respiratoryCredit=true}=cellContext) {
  const terms=sumSteps(steps);
  const includesRespiration=Object.keys(steps).some(id=>reactions[id].respiratory);
  const displayedTerms=includesRespiration?terms:sumSteps(steps,mappedTerms);
  const participants=Object.entries(displayedTerms).map(([id,n])=>({ ...pool(id), n }));
  const boundStates=Object.entries(steps).flatMap(([id,count])=>
    (reactions[id].boundStates || []).map(state=>({...state,n:state.n*count})),
  );
  const ledger=participants.filter(({chemical})=>ledgerSpecies.has(chemical));
  for (const {name,n} of boundStates.filter(({n})=>n>0)) {
    ledger.push({name,n,location:'Enzyme-bound'});
  }
  const boundFadh2=Object.entries(steps).reduce((total,[id,count])=>total+count*
    (reactions[id].location==='g'?0:(reactions[id].boundStates || []).filter(state=>state.id==='fadh2').reduce((sum,{n})=>sum+n,0)),0);
  const cytosolicNadh=terms['nadh.c'] || 0;
  const fixed=participants.reduce((total,{chemical,n})=>total+n*(equivalent[chemical] || 0),0)+
    (respiratoryCredit?2.5*(terms['nadh.m'] || 0):0)+
    (respiratoryCredit && !includesRespiration?1.5*boundFadh2:0);
  const shuttle=shuttleYields.get(steps.aspartateCarrier?'malate-aspartate':steps.gpdM?'glycerol-3-phosphate':cytosolicNadhShuttle);
  const reducedQuinone=steps.gpdM?1.5*(terms['qh2.q'] || 0):0;
  const yields=shuttle?[shuttle,shuttle]:[...shuttleYields.values()];
  const atpEquivalent=includesRespiration && !steps.atpSynthase?null:
    yields.map(yieldPerNadh=>fixed+reducedQuinone+(respiratoryCredit?cytosolicNadh*yieldPerNadh:0)).sort((a,b)=>a-b);
  if (Object.keys(steps).some(id=>reactions[id].uncertain)) return {terms,ledger,atpEquivalent:null,stepCount:Object.keys(steps).length,netEquation:null};
  const locate=new Set(participants.map(({compartment})=>compartment)).size>1;
  return {
    terms, ledger, atpEquivalent, stepCount:Object.keys(steps).length,
    netEquation:equation(displayedTerms,'→',locate,boundStates),
  };
}
