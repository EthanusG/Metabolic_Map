// Authored plate, shared motifs and detail-only entries are presentation
// choices. A missing drawing must never decide whether a reaction exists.
const repeatRoad={
  Dehydrogenase:'betaDehydrogenase',Hydratase:'betaHydratase',
  HydroxyDH:'betaHydroxy',Thiolase:'betaThiolase',
};
const detailGroups={
  'Respiratory membrane':'complex1 complex3 complex4 etfdh atpSynthase ant atpOut pic piOuter',
  'Compartment handoff':'glnMatrix ammonMatrix peroxImport glycinePerox taurinePerox glyMatrix',
  'Unsaturated acyl entry':'oleoylUptake oleoylActivation oleoylCPT1 oleoylOuter oleoylCACT oleoylCPT2 linoleoylUptake linoleoylActivation linoleoylCPT1 linoleoylOuter linoleoylCACT linoleoylCPT2',
  'Unsaturated oxidation bypass':'eciMono eciLin12 decr eciPoly',
  'Redox recycling':'gpx1 gsr txnrd1 qdpr',
  'Matrix one-carbon metabolism':'glycineCleavage shmt2',
};
export const detailReasons=new Map(Object.entries(detailGroups).flatMap(([name,ids])=>
  ids.split(' ').map(id=>[id,name])));

export function presentReactions(plate,reactions) {
  const streets={},representatives={},coverage={};
  for (const [id,segments] of Object.entries(plate.parts)) {
    if (!segments.length) continue;
    // Put the enzyme caption on the cargo-specific lane. Each exchanger
    // can highlight the common return without lettering it five times.
    const [main,...extra]=[...segments].sort((a,b)=>
      Number(!!a.sharedLane)-Number(!!b.sharedLane) || b.length-a.length);
    streets[id]={...main,extra,caption:[.5,main.site?.[1]>0?-18:18],
      paired:reactions[id].direction==='⇌',
      junctions:[...new Map(segments.flatMap(p=>p.junctions || []).map(p=>[p.join(),p])).values()],
      bridgeGaps:segments.flatMap(p=>p.bridgeGaps || [])};
  }
  for (const id of Object.keys(reactions)) {
    if (streets[id]) {
      coverage[id]={mode:'individual',road:id};
      continue;
    }
    const phase=id.match(/^(?:lin|ole)C\d+(Dehydrogenase|Hydratase|HydroxyDH|Thiolase)$/)?.[1];
    const road=plate.representatives?.[id] || (id==='linC10DH'?'betaDehydrogenase':repeatRoad[phase]);
    if (road && streets[road]) {
      representatives[id]=road;
      (streets[road].represents ??= []).push(id);
      streets[id]={representedBy:road,d:streets[road].d};
      coverage[id]={mode:'grouped',road};
    } else {
      coverage[id]={mode:'detail',reason:detailReasons.get(id) || 'Unassigned drawing'};
    }
  }
  return {streets,representatives,coverage};
}
