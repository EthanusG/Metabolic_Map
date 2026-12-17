export const compartments = {
  c: 'Cytosol', i: 'Intermembrane space', m: 'Mitochondrial matrix', q: 'Inner mitochondrial membrane',
  e: 'Extracellular space', b:'Blood-facing space', bl:'Bile canaliculus', ly:'Lysosomal lumen', ldl:'LDL cargo in blood', cm:'Chylomicron remnant cargo in blood', hdl:'HDL cargo in blood', gut:'Intestinal lumen', lymph:'Lymph-facing space', er:'ER lumen', g:'Peroxisome', p:'Chloroplast stroma', l:'Thylakoid lumen', t:'Thylakoid membrane', d:'Lipid droplet', pm:'Plasma membrane',
};

export let cellContext = {name:'Human hepatocyte', cytosolicNadhShuttle:null};

const compounds = {
  glc: ['Glucose', 'C6H12O6', 0, 'sugar', 'D-glucose'],
  g6p: ['Glucose 6-phosphate', 'C6H11O9P', -2, 'sugar', 'G6P'],
  f6p: ['Fructose 6-phosphate', 'C6H11O9P', -2, 'sugar', 'F6P'],
  fbp: ['Fructose 1,6-bisphosphate', 'C6H10O12P2', -4, 'sugar', 'FBP F1,6BP'],
  dhap: ['Dihydroxyacetone phosphate', 'C3H5O6P', -2, 'sugar', 'DHAP'],
  gap: ['Glyceraldehyde 3-phosphate', 'C3H5O6P', -2, 'sugar', 'GAP G3P triose phosphate'],
  bpg: ['1,3-Bisphosphoglycerate', 'C3H4O10P2', -4, '', '1,3-BPG'],
  pg3: ['3-Phosphoglycerate', 'C3H4O7P', -3, '', '3-PG 3PG'],
  pg2: ['2-Phosphoglycerate', 'C3H4O7P', -3, '', '2-PG 2PG'],
  pep: ['Phosphoenolpyruvate', 'C3H2O6P', -3, '', 'PEP'],
  pyr: ['Pyruvate', 'C3H3O3', -1, '', 'pyruvic acid'],
  lac: ['L-Lactate', 'C3H5O3', -1, '', 'lactate'],
  pgl: ['6-Phosphogluconolactone', 'C6H9O9P', -2, 'sugar', '6PGL 6-phosphoglucono-1,5-lactone'],
  pgn: ['6-Phosphogluconate', 'C6H10O10P', -3, 'sugar', '6PG 6PGN'],
  ru5p: ['Ribulose 5-phosphate', 'C5H9O8P', -2, 'sugar', 'Ru5P'],
  r5p: ['Ribose 5-phosphate', 'C5H9O8P', -2, 'sugar', 'R5P'],
  prpp: ['PRPP', 'C5H8O14P3', -5, 'sugar', '5-phosphoribosyl 1-diphosphate phosphoribosyl pyrophosphate'],
  ala: ['L-Alanine', 'C3H7NO2', 0, 'amino', 'alanine Ala'],
  glu: ['L-Glutamate', 'C5H8NO4', -1, 'amino', 'glutamate Glu'],
  accoa: ['Acetyl-CoA', 'C23H34N7O17P3S', -4, '', 'acetyl coenzyme A'],
  oaa: ['Oxaloacetate', 'C4H2O5', -2, '', 'OAA'],
  cit: ['Citrate', 'C6H5O7', -3, '', 'citric acid'],
  icit: ['Isocitrate', 'C6H5O7', -3, '', 'isocitric acid'],
  akg: ['α-Ketoglutarate', 'C5H4O5', -2, '', 'alpha-ketoglutarate 2-oxoglutarate AKG'],
  succoa: ['Succinyl-CoA', 'C25H35N7O19P3S', -5, '', 'succinyl coenzyme A'],
  suc: ['Succinate', 'C4H4O4', -2, '', 'succinic acid'],
  fum: ['Fumarate', 'C4H2O4', -2, '', 'fumaric acid'],
  mal: ['L-Malate', 'C4H4O5', -2, '', 'malate malic acid'],
  atp: ['ATP', 'C10H12N5O13P3', -4, 'atp', 'adenosine triphosphate'],
  adp: ['ADP', 'C10H12N5O10P2', -3, 'adp', 'adenosine diphosphate'],
  amp: ['AMP', 'C10H12N5O7P', -2, 'amp', 'adenosine monophosphate'],
  gdp: ['GDP', 'C10H12N5O11P2', -3, 'gdp', 'guanosine diphosphate'],
  gtp: ['GTP', 'C10H12N5O14P3', -4, 'gtp', 'guanosine triphosphate'],
  nad: ['NAD⁺', 'C21H26N7O14P2', -1, 'nad', 'NAD oxidized nicotinamide adenine dinucleotide'],
  nadh: ['NADH', 'C21H27N7O14P2', -2, 'nadh', 'reduced nicotinamide adenine dinucleotide'],
  nadp: ['NADP⁺', 'C21H25N7O17P3', -3, 'nadp', 'NADP oxidized nicotinamide adenine dinucleotide phosphate'],
  nadph: ['NADPH', 'C21H26N7O17P3', -4, 'nadph', 'reduced nicotinamide adenine dinucleotide phosphate'],
  q: ['Q', 'C59H90O4', 0, 'q', 'CoQ10 ubiquinone coenzyme Q'],
  qh2: ['QH₂', 'C59H92O4', 0, 'qh2', 'CoQ10H2 QH2 ubiquinol reduced coenzyme Q'],
  coa: ['CoA–SH', 'C21H32N7O16P3S', -4, '', 'CoA coenzyme A'],
  h: ['H⁺', 'H', 1, '', 'proton H+'],
  h2o: ['H₂O', 'H2O', 0, '', 'water H2O'],
  co2: ['CO₂', 'CO2', 0, '', 'carbon dioxide CO2'],
  hco3: ['HCO₃⁻', 'CHO3', -1, '', 'bicarbonate HCO3'],
  pi: ['Pᵢ', 'HO4P', -2, '', 'Pi inorganic phosphate'],
};

export const chemicals = Object.fromEntries(Object.entries(compounds).map(([id, fields]) => {
  const [name, formula, charge, color, aliases] = fields;
  return [id, { id, name, formula, charge, color: color || 'intermediate', aliases }];
}));

export const additionalChemicals = {};

export function pool(id) {
  const [chemical, compartment] = id.split('.');
  return { ...(chemicals[chemical] || additionalChemicals[chemical]), ...cellContext.pools?.[id], id, chemical, compartment, location: compartments[compartment] };
}

const regulationEvidence = {
  gckBinding: ['Human GCK–GKRP kinetics', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7140980/'],
  gkrpStructure: ['Human GKRP structure', 'https://pubmed.ncbi.nlm.nih.gov/23621087/'],
  pfk: ['Human PFK isoform kinetics', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7702303/'],
  fbpaseAmp: ['Human liver FBPase AMP site', 'https://pubmed.ncbi.nlm.nih.gov/7961695/'],
  fbpaseFructose: ['Liver FBPase inhibition kinetics', 'https://pubmed.ncbi.nlm.nih.gov/6307691/'],
  pk: ['Human liver pyruvate kinase kinetics', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2687410/'],
  pkPhosphorylation: ['Human pyruvate kinase phosphorylation', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2714166/'],
  g6pd: ['Human G6PD kinetics', 'https://pubmed.ncbi.nlm.nih.gov/1747386/'],
  prs: ['Human PRPS1 structure and kinetics', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10033377/'],
  csNucleotide: ['Rat liver citrate synthase kinetics', 'https://doi.org/10.1042/bj1140597'],
  idhActivation: ['Human IDH3 structure and kinetics', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7752914/'],
  idhInhibition: ['Human IDH3 inhibition', 'https://doi.org/10.1038/srep41882'],
  calcium: ['Calcium binding to purified mammalian enzymes', 'https://doi.org/10.1042/bj2630453'],
};

// Each record identifies one regulator, its effect, and the mechanism at this reaction.
const regulation = {
  gk: [
    ['Glucokinase regulatory protein (GKRP)', 'Inhibition', 'Protein binding', 'Binds glucokinase and retains it in the nucleus when glucose is low.', 'gckBinding'],
    ['Fructose 6-phosphate', 'Inhibition', 'Indirect via GKRP', 'Strengthens GKRP binding to glucokinase, increasing inhibition.', 'gkrpStructure'],
    ['Fructose 1-phosphate', 'Activation', 'Indirect via GKRP', 'Weakens GKRP binding to glucokinase, relieving inhibition.', 'gkrpStructure'],
  ],
  pfk: [
    ['AMP', 'Activation', 'Allosteric', 'Signals low energy and favors fructose 6-phosphate phosphorylation.'],
    ['ADP', 'Activation', 'Allosteric', 'Promotes PFK-1 activity as ADP rises.'],
    ['Fructose 2,6-bisphosphate', 'Activation', 'Allosteric', 'Increases PFK-1 responsiveness to fructose 6-phosphate.'],
    ['ATP', 'Inhibition', 'Allosteric', 'At high concentrations, inhibits PFK-1 even though ATP also supplies the phosphate.', 'pfk'],
    ['Citrate', 'Inhibition', 'Allosteric', 'Can reinforce ATP inhibition, depending on substrate concentrations.', 'pfk'],
  ],
  fbpase: [
    ['AMP', 'Inhibition', 'Allosteric', 'Suppresses fructose 1,6-bisphosphate hydrolysis when energy is low.', 'fbpaseAmp'],
    ['Fructose 2,6-bisphosphate', 'Inhibition', 'Competitive', 'Interferes with substrate binding and suppresses the gluconeogenic bypass.', 'fbpaseFructose'],
  ],
  pk: [
    ['Fructose 1,6-bisphosphate', 'Activation', 'Allosteric', 'Increases affinity for phosphoenolpyruvate, linking upstream glycolysis to this step.', 'pk'],
    ['ATP', 'Inhibition', 'Allosteric', 'Feeds back on liver pyruvate kinase when ATP is abundant.', 'pk'],
    ['L-Alanine', 'Inhibition', 'Allosteric', 'Reduces liver pyruvate kinase affinity for phosphoenolpyruvate.', 'pk'],
    ['Glucagon', 'Inhibition', 'Indirect signaling', 'Raises cAMP, activating protein kinase A and slowing this glycolytic step.', 'pk'],
    ['Protein kinase A (PKA)', 'Inhibition', 'Phosphorylation', 'Phosphorylates the liver enzyme and lowers its affinity for phosphoenolpyruvate.', 'pkPhosphorylation'],
  ],
  g6pd: [
    ['NADPH', 'Inhibition', 'Product feedback', 'Limits entry into the oxidative pentose phosphate pathway when NADPH is abundant.', 'g6pd'],
  ],
  prs: [
    ['Inorganic phosphate', 'Activation', 'Allosteric', 'Stabilizes the active state of human PRPS1.', 'prs'],
    ['ADP', 'Inhibition', 'Allosteric', 'Binds a regulatory site on PRPS1 and reduces PRPP synthesis.', 'prs'],
    ['GDP', 'Inhibition', 'Allosteric', 'Signals guanine nucleotide abundance and suppresses PRPS1 activity.', 'prs'],
  ],
  pdh: [
    ['Acetyl-CoA', 'Inhibition', 'Product feedback', 'Inhibits the complex directly. A high acetyl-CoA-to-CoA ratio also favors kinase-mediated inhibition.'],
    ['NADH', 'Inhibition', 'Product feedback', 'Inhibits the complex directly. A high NADH-to-NAD⁺ ratio also favors kinase-mediated inhibition.'],
    ['ATP', 'Inhibition', 'Indirect via PDH kinase', 'A high ATP-to-ADP ratio favors kinase-mediated inactivation of the complex.'],
    ['PDH kinase (PDK)', 'Inhibition', 'Phosphorylation', 'Adds an inhibitory phosphate to the E1 subunit.'],
    ['PDH phosphatase (PDP)', 'Activation', 'Dephosphorylation', 'Removes inhibitory phosphate from E1, restoring activity.'],
    ['Ca²⁺', 'Activation', 'Indirect via PDH phosphatase', 'Stimulates the calcium-sensitive phosphatase, which reactivates the complex.'],
  ],
  pc: [
    ['Acetyl-CoA', 'Activation', 'Allosteric', 'Stimulates pyruvate carboxylase and favors oxaloacetate production.'],
  ],
  cs: [
    ['Citrate', 'Inhibition', 'Product feedback', 'Accumulated citrate can slow its own production.'],
    ['Succinyl-CoA', 'Inhibition', 'Feedback', 'A downstream cycle intermediate feeds back on citrate synthesis.'],
    ['ATP', 'Inhibition', 'Competitive', 'Competes with acetyl-CoA in rat liver enzyme assays.', 'csNucleotide'],
    ['NADH', 'Inhibition', 'Redox feedback', 'High NADH can reduce citrate synthase activity.'],
    ['ADP', 'Inhibition', 'Competitive', 'Competes with acetyl-CoA in rat liver assays. Its effect in human hepatocytes is unconfirmed.', 'csNucleotide'],
  ],
  idh: [
    ['ADP', 'Activation', 'Allosteric', 'Strengthens citrate-dependent activation of human IDH3.', 'idhActivation'],
    ['Ca²⁺', 'Activation', 'Calcium binding', 'Stimulates NAD⁺-dependent isocitrate dehydrogenase in mammalian enzyme assays.', 'calcium'],
    ['Citrate', 'Activation', 'Allosteric', 'Binds a regulatory site and increases human IDH3 activity.', 'idhActivation'],
    ['ATP', 'Inhibition', 'Energy-state feedback', 'High ATP reduces IDH3 activity.'],
    ['NADH', 'Inhibition', 'Product feedback', 'Feeds back on human IDH3 as NADH accumulates.', 'idhInhibition'],
  ],
  sdh: [
    ['Malonate', 'Inhibition', 'Competitive', 'Competes with succinate for the enzyme’s substrate-binding site.'],
  ],
  ogdh: [
    ['Ca²⁺', 'Activation', 'Calcium binding', 'Increases the complex’s affinity for 2-oxoglutarate in mammalian enzyme assays.', 'calcium'],
    ['Succinyl-CoA', 'Inhibition', 'Product feedback', 'Slows the complex when succinyl-CoA accumulates.'],
    ['NADH', 'Inhibition', 'Product feedback', 'Slows the complex when the NADH-to-NAD⁺ ratio rises.'],
  ],
};

function reaction(name, short, location, direction, tone, stoich, options = {}) {
  const terms = Object.fromEntries(Object.entries(stoich).map(([id, n]) => [id.includes('.') ? id : id + '.' + location, n]));
  return { name, short, location, direction, tone, terms, ...options };
}

const reactionData = {
  gk: reaction('Glucokinase', 'Glucokinase', 'c', '→', 'cat', { glc:-1, atp:-1, g6p:1, adp:1, h:1 }, { ec:'2.7.1.2', cofactors:['Mg²⁺'], aliases:'hexokinase IV GCK' }),
  pgi: reaction('Glucose-6-phosphate isomerase', 'Phosphoglucose isomerase', 'c', '⇌', 'cat', { g6p:-1, f6p:1 }, { ec:'5.3.1.9', aliases:'PGI GPI phosphohexose isomerase', reverse:'ana' }),
  pfk: reaction('Phosphofructokinase-1', 'PFK-1', 'c', '→', 'cat', { f6p:-1, atp:-1, fbp:1, adp:1, h:1 }, { ec:'2.7.1.11', cofactors:['Mg²⁺'], aliases:'PFK PFKL phosphofructokinase' }),
  fbpase: reaction('Fructose-1,6-bisphosphatase', 'FBPase-1', 'c', '→', 'ana', { fbp:-1, h2o:-1, f6p:1, pi:1 }, { ec:'3.1.3.11', cofactors:['Mg²⁺'], description:'Gluconeogenic bypass of phosphofructokinase. Hydrolysis releases inorganic phosphate.' }),
  ald: reaction('Fructose-bisphosphate aldolase', 'Aldolase', 'c', '⇌', 'cat', { fbp:-1, dhap:1, gap:1 }, { ec:'4.1.2.13', reverse:'ana', aliases:'ALDOB' }),
  tpi: reaction('Triose-phosphate isomerase', 'Triose phosphate isomerase', 'c', '⇌', 'cat', { dhap:-1, gap:1 }, { ec:'5.3.1.1', reverse:'ana', aliases:'TPI TIM' }),
  gapdh: reaction('Glyceraldehyde-3-phosphate dehydrogenase', 'GAP dehydrogenase', 'c', '⇌', 'cat', { gap:-1, nad:-1, pi:-1, bpg:1, nadh:1, h:1 }, { ec:'1.2.1.12', reverse:'ana', aliases:'GAPDH' }),
  pgk: reaction('Phosphoglycerate kinase', 'Phosphoglycerate kinase', 'c', '⇌', 'cat', { bpg:-1, adp:-1, pg3:1, atp:1 }, { ec:'2.7.2.3', reverse:'ana', cofactors:['Mg²⁺'], aliases:'PGK' }),
  pgm: reaction('Phosphoglycerate mutase', 'Phosphoglycerate mutase', 'c', '⇌', 'cat', { pg3:-1, pg2:1 }, { ec:'5.4.2.11', reverse:'ana', cofactors:['2,3-bisphosphoglycerate (priming cofactor)'], aliases:'PGM PGAM' }),
  eno: reaction('Enolase', 'Enolase', 'c', '⇌', 'cat', { pg2:-1, pep:1, h2o:1 }, { ec:'4.2.1.11', reverse:'ana', cofactors:['Mg²⁺'] }),
  pk: reaction('Pyruvate kinase', 'Pyruvate kinase', 'c', '→', 'cat', { pep:-1, adp:-1, h:-1, pyr:1, atp:1 }, { ec:'2.7.1.40', cofactors:['Mg²⁺','K⁺'], aliases:'PK PKLR' }),
  g6pd: reaction('Glucose-6-phosphate dehydrogenase', 'G6P dehydrogenase', 'c', '→', 'cat', { g6p:-1, nadp:-1, pgl:1, nadph:1, h:1 }, { ec:'1.1.1.49', aliases:'G6PD', description:'The oxidative pentose phosphate pathway supplies NADPH for reductive biosynthesis and antioxidant systems.' }),
  pgls: reaction('6-Phosphogluconolactonase', 'Lactonase', 'c', '→', 'cat', { pgl:-1, h2o:-1, pgn:1, h:1 }, { ec:'3.1.1.31', aliases:'PGLS' }),
  pgd: reaction('6-Phosphogluconate dehydrogenase', '6PG dehydrogenase', 'c', '→', 'cat', { pgn:-1, nadp:-1, ru5p:1, nadph:1, co2:1 }, { ec:'1.1.1.44', aliases:'6PGD PGD', url:'https://www.rhea-db.org/rhea/10116' }),
  rpi: reaction('Ribose-5-phosphate isomerase', 'Ribose phosphate isomerase', 'c', '⇌', 'shared', { ru5p:-1, r5p:1 }, { ec:'5.3.1.6', aliases:'RPI RPIA' }),
  prs: reaction('Ribose-phosphate diphosphokinase', 'PRPP synthetase', 'c', '→', 'ana', { r5p:-1, atp:-1, prpp:1, amp:1, h:1 }, { ec:'2.7.6.1', cofactors:['Mg²⁺'], aliases:'PRPS PRPP synthase', description:'Ribose 5-phosphate is activated to PRPP, a precursor for nucleotide synthesis.' }),
  ldh: reaction('Lactate dehydrogenase', 'Lactate dehydrogenase', 'c', '⇌', 'shared', { pyr:-1, nadh:-1, h:-1, lac:1, nad:1 }, { ec:'1.1.1.27', aliases:'LDH fermentation Cori cycle', description:'Reduction of pyruvate regenerates cytosolic NAD⁺. In the opposite direction, lactate supplies pyruvate, including for hepatic gluconeogenesis.' }),
  alt: reaction('Alanine aminotransferase', 'Alanine aminotransferase', 'c', '⇌', 'ana', { pyr:-1, glu:-1, ala:1, akg:1 }, { ec:'2.6.1.2', reverse:'cat', cofactors:['PLP'], aliases:'ALT GPT transamination', backbonePairs:[['pyr.c','ala.c'],['glu.c','akg.c']] }),
  vdac: reaction('Outer membrane porin', 'VDAC', 'i', '⇌', 'transport', { 'pyr.c':-1, pyr:1 }, { aliases:'VDAC porin outer membrane pyruvate', url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4388599/', description:'The model represents passive passage through outer-membrane VDAC porins between cytosolic and intermembrane pyruvate pools.' }),
  mpc: reaction('Mitochondrial pyruvate carrier', 'MPC · H⁺ symport', 'q', '→', 'transport', { 'pyr.i':-1, 'h.i':-1, 'pyr.m':1, 'h.m':1 }, { aliases:'MPC1 MPC2 transporter pyruvate import proton symport', url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12007569/', description:'Pyruvate and a proton enter the matrix through the inner-membrane carrier. The map shows the uptake direction driven by the proton gradient.' }),
  pdh: reaction('Pyruvate dehydrogenase complex', 'PDH complex', 'm', '→', 'cat', { pyr:-1, coa:-1, nad:-1, accoa:1, co2:1, nadh:1 }, { ec:'1.2.1.104 (overall)', cofactors:['TPP','lipoyl groups','FAD (enzyme-bound)'], aliases:'PDH PDC' }),
  pc: reaction('Pyruvate carboxylase', 'Pyruvate carboxylase', 'm', '→', 'ana', { pyr:-1, hco3:-1, atp:-1, oaa:1, adp:1, pi:1, h:1 }, { ec:'6.4.1.1', cofactors:['Biotin'], aliases:'PC anaplerosis' }),
  cs: reaction('Citrate synthase', 'Citrate synthase', 'm', '→', 'cat', { oaa:-1, accoa:-1, h2o:-1, cit:1, coa:1, h:1 }, { ec:'2.3.3.1', description:'Two primary substrates converge. Oxaloacetate provides the four-carbon acceptor and acetyl-CoA contributes the two-carbon acetyl group.' }),
  aco: reaction('Aconitate hydratase', 'Aconitase', 'm', '⇌', 'shared', { cit:-1, icit:1 }, { ec:'4.2.1.3', cofactors:['[4Fe–4S]'], aliases:'ACO2 aconitate cis-aconitate', description:'Dehydration and rehydration proceed through cis-aconitate, shown here as one net enzyme step.' }),
  idh: reaction('Isocitrate dehydrogenase (NAD⁺)', 'Isocitrate dehydrogenase', 'm', '→', 'cat', { icit:-1, nad:-1, akg:1, co2:1, nadh:1 }, { ec:'1.1.1.41', cofactors:['Mg²⁺ (alternative)','Mn²⁺ (alternative)'], aliases:'IDH3 NAD-dependent' }),
  ogdh: reaction('2-Oxoglutarate dehydrogenase complex', 'α-KG dehydrogenase', 'm', '→', 'cat', { akg:-1, coa:-1, nad:-1, succoa:1, co2:1, nadh:1 }, { ec:'1.2.1.105 (overall)', cofactors:['TPP','lipoyl groups','FAD (enzyme-bound)'], aliases:'OGDH KGDH alpha-ketoglutarate dehydrogenase' }),
  scs: reaction('Succinyl-CoA synthetase (GDP/GTP-linked)', 'Succinyl-CoA synthetase', 'm', '⇌', 'cat', { succoa:-1, gdp:-1, pi:-1, suc:1, coa:1, gtp:1 }, { ec:'6.2.1.4', cofactors:['Mg²⁺'], aliases:'SCS succinate-CoA ligase GTP-forming SUCLG2', reverse:'shared', description:'This map uses the liver-expressed GDP/GTP isoenzyme. The displayed TCA direction makes GTP by substrate-level phosphorylation.' }),
  sdh: reaction('Succinate dehydrogenase', 'Succinate dehydrogenase', 'q', '→', 'cat', { 'suc.m':-1, q:-1, 'fum.m':1, qh2:1 }, { ec:'1.3.5.1', cofactors:['FAD/FADH₂ (enzyme-bound)','Fe–S centers'], aliases:'SDH complex II FAD FADH2 FADH₂', mapOmit:['q.q','qh2.q'],
    boundStates:[
      {id:'fad', name:'FAD', n:-1, aliases:'flavin adenine dinucleotide oxidized'},
      {id:'fadh2', name:'FADH₂', n:1, aliases:'FADH2 flavin adenine dinucleotide reduced'},
    ], url:'https://reactome.org/content/detail/R-HSA-163213', description:'Succinate oxidation reduces enzyme-bound FAD to FADH₂. Electron transfer through Complex II regenerates the bound FAD.' }),
  fum: reaction('Fumarate hydratase', 'Fumarase', 'm', '⇌', 'shared', { fum:-1, h2o:-1, mal:1 }, { ec:'4.2.1.2' }),
  mdh: reaction('Malate dehydrogenase', 'Malate dehydrogenase', 'm', '⇌', 'shared', { mal:-1, nad:-1, oaa:1, nadh:1, h:1 }, { ec:'1.1.1.37', aliases:'MDH2' }),
};

export let reactions = Object.fromEntries(Object.entries(reactionData).map(([id, reaction])=>[
  id, { ...reaction, regulation:(regulation[id] || []).map(([regulator, effect, mechanism, description, evidence])=>{
    const [reference,url] = regulationEvidence[evidence] || [];
    return { regulator, effect, mechanism, description, reference, url };
  }) },
]));

export let routes = {
  glycolysis: { name:'Glycolysis', from:'glc.c', to:'pyr.c', region:'Cytosol', seeds:{'atp.c':2}, steps:{gk:1,pgi:1,pfk:1,ald:1,tpi:1,gapdh:2,pgk:2,pgm:2,eno:2,pk:2}, note:'Per glucose. Two ATP are invested, four are recovered, and both triose phosphates enter the payoff phase.' },
  lactate: { name:'Lactate fermentation', from:'glc.c', to:'lac.c', region:'Cytosol', extend:'glycolysis', seeds:{'atp.c':2,'nad.c':2}, steps:{ldh:2}, note:'Per glucose. Two ATP are invested. Lactate formation regenerates the starting cytosolic NAD⁺ pool.' },
  oxidative: { name:'Oxidative pentose phosphate', from:'g6p.c', to:'r5p.c', region:'Cytosol', steps:{g6pd:1,pgls:1,pgd:1,rpi:1}, note:'Per glucose 6-phosphate. Only the oxidative arm and ribose isomerization are included.' },
  prpp: { name:'PRPP synthesis', from:'r5p.c', to:'prpp.c', region:'Cytosol', steps:{prs:1}, note:'Per ribose 5-phosphate. PRPP feeds nucleotide biosynthesis.' },
  import: { name:'Pyruvate to acetyl-CoA', from:'pyr.c', to:'accoa.m', region:compartments.c+' → '+compartments.m, steps:{vdac:1,mpc:1,pdh:1}, note:'Per cytosolic pyruvate. Import requires a favorable proton gradient. CoA and NAD⁺ are supplied in the matrix.' },
  replenish: { name:'Oxaloacetate replenishment', from:'pyr.c', to:'oaa.m', region:compartments.c+' → '+compartments.m, steps:{vdac:1,mpc:1,pc:1}, note:'Per cytosolic pyruvate. Requires matrix ATP and bicarbonate, acetyl-CoA activation, and a favorable proton gradient.' },
  cycle: { name:'Citric acid cycle', from:'accoa.m', to:'co2.m', region:'Mitochondrion', seeds:{'oaa.m':1}, steps:{cs:1,aco:1,idh:1,ogdh:1,scs:1,sdh:1,fum:1,mdh:1}, note:'Per acetyl-CoA with catalytic oxaloacetate. The GDP-linked isoenzyme produces GTP. Complex II reduces its bound FAD to FADH₂ once per turn and regenerates FAD as it transfers electrons. Respiratory reoxidation occurs outside the mapped cycle.' },
  bypass: { name:'Fructose bisphosphatase bypass', from:'fbp.c', to:'f6p.c', region:'Cytosol', steps:{fbpase:1}, note:'The cytosolic hydrolysis step of gluconeogenesis.' },
};

export const coreReactions = reactions;
export const coreRoutes = routes;

export function useProfile(profile) {
  cellContext = profile;
  reactions = profile.reactions;
  routes = profile.routes;
}

export function reactionSteps(route) {
  return { ...(route.extend ? reactionSteps(routes[route.extend]) : {}), ...route.steps };
}

export function mappedTerms(reaction) {
  return reaction.mapOmit
    ? Object.fromEntries(Object.entries(reaction.terms).filter(([id])=>!reaction.mapOmit.includes(id)))
    : reaction.terms;
}

export function sumSteps(steps, termsFor = reaction=>reaction.terms) {
  const ledger = {};
  for (const [id, count] of Object.entries(steps)) {
    for (const [species, n] of Object.entries(termsFor(reactions[id]))) {
      ledger[species] = (ledger[species] || 0) + count * n;
    }
  }
  return Object.fromEntries(Object.entries(ledger).filter(([, n]) => n));
}

export function equation(terms, direction = '→', locate = false, boundStates = []) {
  const coefficient = n => Math.abs(n) === 1 ? '' : Math.abs(n) + '× ';
  const render = sign => {
    const pools = Object.entries(terms).filter(([, n])=>Math.sign(n)===sign).map(([id,n])=>{
      const species = pool(id);
      const tag = {c:'cyt',i:'IMS',q:'IMM',m:'matrix',p:'stroma',l:'lumen',t:'thylakoid',e:'outside',b:'blood',bl:'bile',ly:'lysosome',ldl:'LDL',cm:'remnant',hdl:'HDL',gut:'gut',lymph:'lymph',er:'ER',g:'peroxisome',d:'droplet',pm:'membrane'}[species.compartment];
      return coefficient(n)+species.name+(locate?' ['+tag+']':'');
    });
    const bound = boundStates.filter(({n})=>Math.sign(n)===sign)
      .map(({name,n})=>coefficient(n)+name+' (enzyme-bound)');
    return [...pools,...bound].join(' + ');
  };
  return render(-1) + ' ' + direction + ' ' + render(1);
}

export function conservation(terms) {
  const balance = {};
  for (const [id, n] of Object.entries(terms)) {
    const species = pool(id);
    balance.charge = (balance.charge || 0) + species.charge * n;
    for (const [, atom, count] of species.formula.matchAll(/([A-Z][a-z]?)(\d*)/g)) {
      balance[atom] = (balance[atom] || 0) + Number(count || 1) * n;
    }
  }
  return Object.fromEntries(Object.entries(balance).filter(([, n]) => n));
}
