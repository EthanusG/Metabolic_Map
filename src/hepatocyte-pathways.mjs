// Keep the Directions catalog in pathway order rather than model insertion order.
export const pathwayGroups = [
  ['Carbohydrate metabolism', [
    'glycolysis','lactate','gluconeogenesis','gluconeogenesisMalate','bypass','f26Control',
    'glycogenArchitecture','glycogenSynthesis','glycogenBreakdown','oxidative','pentoseReturn','glutathioneDefense',
    'fructose','galactose','cori','glucoseAlanine',
  ]],
  ['Mitochondrial metabolism and shuttles', [
    'aerobicGlucose','respiratoryChain','etfRespiration','oxidativePhosphorylation','import','cycle','replenish','propionate','malateAspartate','glycerolShuttle',
    'citrateExport','citrateMalateRelay','citratePyruvateReturn','citrateReturnMdh',
  ]],
  ['Amino acid metabolism and the urea cycle', [
    'urea','nitrogenDisposal','ammoniaDisposal','aspartateShunt','glycineOneCarbon','pterinTurnover','liverAlanine','serine','serineOxidation','proline','prolineOxidation',
    'transsulfuration','cysteineCarbon','taurineBile','threonineOxidation','tyrosineCatabolism','histidineOxidation',
    'lysineOxidation','tryptophanOxidation','valineKetoLiver','leucineKetoLiver','isoleucineKetoLiver',
  ]],
  ['Folate, methionine and NAD⁺', ['folateCycle','methionineCycle','tryptophanNAD']],
  ['Nucleotide metabolism', [
    'prpp','purine','adenineNucleotide','guanineNucleotide','purineSalvage','purineBreak','guanineBreak',
    'pyrimidine','pyrimidineNucleosideSalvage','pyrimidinePhosphorylation','nucleotideReduction','thioredoxinRelay','thymidylate',
    'cytidineTurnover','uracilBreak','thymineBreak','pyrimidineCarbonReturn','umpToAcetyl','dtmpToSuccoa','thymineToTCA',
  ]],
  ['Fatty acids and ketone bodies', [
    'fattySynthesis','citrateLipogenesis','oddFas15','oddFas17','elongationDesaturation','carnitineRelay','beta','palmitateOxidation','unsaturatedMono','unsaturatedPoly','oddEntry',
    'oddBeta15','oddBeta','oddBetaToTCA','perox','peroxEntry','peroxisomalProducts','catalase','ketogenesis',
  ]],
  ['Glycerolipids, membrane lipids and lipoproteins', [
    'glycerolEntry','tagAssembly','lipolysis','phospholipids','phosphatidylcholine','phosphatidylethanolamine',
    'phosphatidylserine','phosphatidylserineFromPE','phosphatidylinositol','mitoLipids','cardiolipin',
    'sphingolipids','lipoproteins','ldlClearance','remnantClearance','hdlReturn','vldlTAG','vldlCE',
  ]],
  ['Cholesterol and bile acids', [
    'sterolSeries','sterolFromAcetyl','sterols','cholesterol','classicBile','sideChain','conjugation',
    'cholateglyBile','cholatetauBile','cdcaglyBile','cdcatauBile',
  ]],
];

// Interpret each itinerary as a whole. Acyl activation prepares a substrate
// for oxidation, and the two carnitine transferases serve one import route.
// Keep individual arrow colors and any authored route role independent.
const roles={
  unsaturatedMono:'cat',unsaturatedPoly:'cat',palmitateOxidation:'cat',oddBeta15:'cat',
  oddBetaToTCA:'cat',peroxisomalProducts:'cat',dtmpToSuccoa:'cat',threonineOxidation:'cat',
  valineKetoLiver:'cat',leucineKetoLiver:'cat',
  carnitineRelay:'transport',oddEntry:'transport',vldlCE:'transport',
  folateCycle:'shared',thioredoxinRelay:'shared',pterinTurnover:'shared',
  nucleotideReduction:'ana',classicBile:'ana',conjugation:'ana',tryptophanNAD:'ana',
};
export function pathwayRole(id,steps,reactions) {
  if (roles[id]) return roles[id];
  const tones=new Set(Object.entries(steps).map(([key,n])=>{
    const r=reactions[key];
    return n<0 && r.reverse ? r.reverse : r.tone;
  }));
  if (tones.size===1) return [...tones][0];
  if (tones.has('cat')===tones.has('ana')) return 'shared';
  return tones.has('cat') ? 'cat' : 'ana';
}

export const pathwayNames = {
  lactate:'Glycolysis to lactate',
  oxidative:'Oxidative pentose phosphate pathway',
  pentoseReturn:'Nonoxidative pentose phosphate pathway',
  fructose:'Fructose metabolism',
  galactose:'Galactose metabolism',
  import:'Pyruvate import and oxidation',
  replenish:'Oxaloacetate synthesis from pyruvate',
  bypass:'Fructose 1,6-bisphosphatase bypass',
  glycogenArchitecture:'Glycogen synthesis and breakdown',
  purineSalvage:'Purine salvage',
  pyrimidineNucleosideSalvage:'Pyrimidine nucleoside salvage',
  serine:'Serine synthesis',
  transsulfuration:'Cysteine synthesis',
  histidineOxidation:'Histidine degradation',
  lysineOxidation:'Lysine degradation',
  tryptophanOxidation:'Tryptophan degradation',
  tryptophanNAD:'NAD⁺ synthesis',
  methionineCycle:'Methionine cycle',
  folateCycle:'Folate and one-carbon metabolism',
  carnitineRelay:'Carnitine shuttle',
  elongationDesaturation:'Fatty acid elongation and desaturation',
  oddFas15:'Odd-chain fatty acid synthesis (C₁₅)',
  oddFas17:'Odd-chain fatty acid synthesis (C₁₇)',
  ketogenesis:'Ketogenesis',
  phosphatidylserine:'Phosphatidylserine and mitochondrial phosphatidylethanolamine synthesis',
  mitoLipids:'Mitochondrial phospholipid synthesis',
  sphingolipids:'Sphingolipid synthesis',
  lipoproteins:'Lipoprotein lipid uptake and export',
  sterolSeries:'Cholesterol synthesis',
  classicBile:'Bile acid synthesis',
  sideChain:'Bile acid side-chain oxidation',
  conjugation:'Bile acid side-chain shortening and conjugation',
  cholateglyBile:'Glycocholate synthesis and export',
  cholatetauBile:'Taurocholate synthesis and export',
  cdcaglyBile:'Glycochenodeoxycholate synthesis and export',
  cdcatauBile:'Taurochenodeoxycholate synthesis and export',
};
