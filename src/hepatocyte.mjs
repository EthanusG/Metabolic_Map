import {placeLabels} from './hepatocyte-labels.mjs';
import structures from './hepatocyte-structures/index.json' with {type:'json'};
import enzymeCodes from './hepatocyte-ec.json' with {type:'json'};
import plate from './hepatocyte-geometry.json' with {type:'json'};
import model from '../illustrations/hepatocyte/hepatocyte-topology.json' with {type:'json'};
import {additionalChemicals, chemicals, compartments, pool} from './chemistry.mjs';

const {nodes,parts,representatives,scale} = plate;
// The keys are the headings in the source SVG. The optional second entry is
// the site's caption, with explicit line breaks for screen-sized lettering.
const pathwayLabels = {
  'GLYCOGEN TURNOVER':['glycogenArchitecture','GLYCOGEN SYNTHESIS|AND BREAKDOWN'],
  GALACTOSE:['galactose','GALACTOSE METABOLISM'],
  FRUCTOSE:['fructose','FRUCTOSE METABOLISM'],
  GLYCOLYSIS:['glycolysis'],
  'GLUCONEOGENIC RETURNS':['gluconeogenesis','GLUCONEOGENESIS'],
  'GLYCEROL 3-PHOSPHATE SHUTTLE':['glycerolShuttle'],
  'CITRIC ACID CYCLE':['cycle'],
  'PENTOSE PHOSPHATES':['oxidative','OXIDATIVE PENTOSE|PHOSPHATE PATHWAY'],
  'NONOXIDATIVE RETURNS':['pentoseReturn','NONOXIDATIVE PENTOSE|PHOSPHATE PATHWAY'],
  PURINES:['purine','DE NOVO PURINE SYNTHESIS'],
  SALVAGE:['purineSalvage','PURINE SALVAGE'],
  'PYRIMIDINE SYNTHESIS':['pyrimidine','DE NOVO PYRIMIDINE|SYNTHESIS'],
  'NUCLEOSIDE SALVAGE':['pyrimidineNucleosideSalvage','PYRIMIDINE|NUCLEOSIDE SALVAGE'],
  'URACIL BREAKDOWN':['uracilBreak','URACIL DEGRADATION'],
  'THYMINE BREAKDOWN':['thymineBreak','THYMINE DEGRADATION'],
  'FOLATE INTERCONVERSIONS':['folateCycle','FOLATE AND ONE-CARBON|METABOLISM'],
  'SERINE SYNTHESIS':['serine'],
  'HISTIDINE BREAKDOWN':['histidineOxidation','HISTIDINE DEGRADATION'],
  'UREA CYCLE':['urea'],
  'MALATE–ASPARTATE SHUTTLE':['malateAspartate'],
  'METHIONINE TURNOVER':['methionineCycle','METHIONINE CYCLE'],
  TRANSSULFURATION:['transsulfuration','CYSTEINE SYNTHESIS'],
  'PHENYLALANINE AND TYROSINE':['tyrosineCatabolism','PHENYLALANINE AND TYROSINE|DEGRADATION'],
  'NAD⁺ BIOSYNTHESIS':['tryptophanNAD','NAD⁺ SYNTHESIS'],
  'TRYPTOPHAN BREAKDOWN':['tryptophanOxidation','TRYPTOPHAN DEGRADATION'],
  'LYSINE BREAKDOWN':['lysineOxidation','LYSINE DEGRADATION'],
  'ISOLEUCINE-DERIVED KETO ACID':['isoleucineKetoLiver','ISOLEUCINE-DERIVED|KETO ACID OXIDATION'],
  'VALINE-DERIVED KETO ACID':['valineKetoLiver','VALINE-DERIVED|KETO ACID OXIDATION'],
  'LEUCINE-DERIVED KETO ACID':['leucineKetoLiver','LEUCINE-DERIVED|KETO ACID OXIDATION'],
  KETOGENESIS:['ketogenesis'],
  PROLINE:['proline','PROLINE SYNTHESIS'],
  'SPHINGOLIPID SYNTHESIS':['sphingolipids'],
  'PHOSPHOLIPID SYNTHESIS':['phospholipids'],
  'GLYCEROLIPID SYNTHESIS':['tagAssembly','TRIACYLGLYCEROL|SYNTHESIS'],
  'MITOCHONDRIAL PHOSPHOLIPIDS':['mitoLipids','MITOCHONDRIAL|PHOSPHOLIPID SYNTHESIS'],
  'ELONGATION AND DESATURATION':['elongationDesaturation','FATTY ACID ELONGATION|AND DESATURATION'],
  'FATTY ACID SYNTHESIS':['fattySynthesis'],
  'CARNITINE SHUTTLE':['carnitineRelay'],
  'MITOCHONDRIAL β-OXIDATION':['beta'],
  'β-OXIDATION':['perox','PEROXISOMAL|β-OXIDATION'],
  'STEROL SYNTHESIS':['sterolSeries','CHOLESTEROL|SYNTHESIS'],
  'CLASSIC BILE ACID SYNTHESIS':['classicBile','BILE ACID SYNTHESIS'],
  LIPOPROTEINS:['lipoproteins','LIPOPROTEIN LIPID|UPTAKE AND EXPORT'],
  'C₂₇ SIDE-CHAIN OXIDATION':['sideChain','BILE ACID|SIDE-CHAIN OXIDATION'],
  'PEROXISOMAL SHORTENING AND CONJUGATION':['conjugation','BILE ACID SIDE-CHAIN|SHORTENING AND CONJUGATION'],
};
const primaryPathways=[
  'glycogenArchitecture','glycolysis','gluconeogenesis','oxidative','cycle','urea',
  'fattySynthesis','beta','ketogenesis','sterolSeries',
];
const secondaryPathwayZoom=.135;

// Site caption anchors in plate coordinates. Cycles use the center of the
// visible loop. Linear pathways use open space beside their main reactions.
const pathwayCenters={
  glycogenArchitecture:[1776,1080],
  oxidative:[1510,3030],
  glycerolShuttle:[3670,3670],
  urea:[4536,5680],
  cycle:[6348,5032],
  fattySynthesis:[10960,3507],
  beta:[8940,5160],
  perox:[11564,7110],
  lysineOxidation:[8130,4260],
  proline:[6050,5870],
  ketogenesis:[6560,6730],
  elongationDesaturation:[10428,1550],
  mitoLipids:[13200,5520],
  tagAssembly:[14930,2520],
  sterolSeries:[18900,4020],
};
const regions={
  c:[335,174,2180,962],m:[989,910,3665,1858],er:[403,460,609,600],d:[2028,345,2233,685],
  g:[2752,1584,3550,1876],ly:[4230,350,4450,604],bl:[2860,1925,3528,2064],
};
// Area centers of the compartment contours in the source plate.
const locationLabels=[
  {text:'ER LUMEN',x:2008,y:2112,kind:'region compact-region er-lumen'},
  {text:'MITOCHONDRION',x:8732,y:5443,kind:'region matrix'},
  {text:'LIPID|DROPLET',x:8520,y:2108,kind:'region compact-region'},
  {text:'PEROXISOME',x:12604,y:6960,kind:'region'},
  {text:'LYSOSOME',x:17360,y:1908,kind:'region compact-region lysosome-label'},
  {text:'BILE CANALICULUS',x:12776,y:7978,kind:'region'},
].map(label=>({...label,centered:true,priority:primaryPathways.length}));

const landmarks=plate.headings.flatMap(h=>{
  const name=h.text.replaceAll('|',' ');
  const [route,text=h.text]=pathwayLabels[name] || [];
  if (!route) return [];
  const center=pathwayCenters[route];
  const [x,y]=center || [h.x,h.y];
  const primary=primaryPathways.indexOf(route);
  const secondary=primary<0;
  const priority=secondary ? primaryPathways.length+1 : primary;
  return [{...h,x,y,text,kind:'region',route,priority,centered:Boolean(center),aliases:name,
    minimumZoom:secondary ? secondaryPathwayZoom : 0}];
}).concat(locationLabels);

function registerChemicals() {
  for (const {chemical:id,name,formula,charge,color} of Object.values(model.pools)) {
    if (chemicals[id] || additionalChemicals[id]) continue;
    additionalChemicals[id]={id,name,formula,charge,color,aliases:'',unit:!formula || /ACP/i.test(name)};
  }
}

// One printed heading can cover several alternative products. These are
// collections for inspection, never summed as a single metabolic conversion.
function addDistricts(routes) {
  function district(key,name,note,paths,ids=[]) {
    const steps=Object.fromEntries([...ids,...paths.flatMap(p=>Object.keys(routes[p].steps))].map(k=>[k,1]));
    routes[key]={name,note,steps,summary:false,collection:true};
  }
  district('phospholipids','Phospholipid synthesis','The branches produce phosphatidylcholine, phosphatidylethanolamine, phosphatidylserine and phosphatidylinositol.',
    ['phosphatidylcholine','phosphatidylethanolamine','phosphatidylserine','phosphatidylinositol']);
  district('mitoLipids','Mitochondrial phospholipids','Phosphatidate supplies cardiolipin synthesis. Phosphatidylserine supplies a separate route to phosphatidylethanolamine.',
    ['cardiolipin'],['psToImm','pisd','peToEr']);
  district('lipoproteins','Lipoproteins','LDL and remnant cargo reach the lysosome. HDL supplies cholesteryl ester through selective uptake. VLDL carries lipid out of the cell.',
    ['ldlClearance','remnantClearance','hdlReturn','vldlCE','vldlTAG']);
  district('sterolSeries','Sterol synthesis','The mevalonate pathway supplies the isoprene units for squalene, lanosterol and cholesterol.',
    ['sterols','cholesterol'],['thioSterol','hmg1','hmgcr']);
  const bile=['cholateglyBile','cholatetauBile','cdcaglyBile','cdcatauBile'];
  district('classicBile','Classic bile acid synthesis','Cholesterol enters the cholate and chenodeoxycholate branches. Each can be conjugated with glycine or taurine before canalicular export.',bile);
  const bileSteps=Object.keys(routes.classicBile.steps);
  district('sideChain','C₂₇ side-chain oxidation','The two branches share mitochondrial side-chain oxidation by CYP27A1.',[],
    bileSteps.filter(k=>/mito|cyp27/.test(k)));
  district('conjugation','Peroxisomal shortening and conjugation','Shortening releases propionyl-CoA. The remaining bile acyl-CoA accepts either glycine or taurine.',[],
    bileSteps.filter(k=>/activate|peroxIn|acox|shorten|gly$|tau$/.test(k)));
}

function buildRoutes(base,reactions) {
  const routes={};
  for (const [id,entry] of Object.entries(model.pathways)) {
    if (Object.keys(entry.steps).every(k=>reactions[k])) routes[id]={...base.routes[id],...entry};
  }
  addDistricts(routes);
  const branches={
    purineSalvage:'APRT converts adenine to AMP. HGPRT uses hypoxanthine or guanine to make IMP or GMP. All three transfers use PRPP.',
    pyrimidineNucleosideSalvage:'Phosphorylation recovers UMP from uridine, CMP from cytidine and dTMP from thymidine.',
    nucleotideReduction:'Ribonucleotide reductase supplies deoxyribonucleotides. The thymidine branch passes through dUMP and uses a folate donor to form dTMP.',
  };
  for (const [key,note] of Object.entries(branches)) Object.assign(routes[key],{note,summary:false,collection:true});
  for (const [id,route] of Object.entries(routes)) {
    const steps=Object.keys(route.steps).map(k=>reactions[k]);
    const sites=[...new Set(steps.map(r=>compartments[r.location]))];
    route.region ||= sites.join(' · ');
    route.tone ||= steps.find(r=>r.tone!=='transport')?.tone || 'transport';
    route.cycle ||= ['cycle','urea','folateCycle','methionineCycle','beta','perox'].includes(id);
    if (route.status==='polymer-topology' || steps.some(r=>r.symbolic)) route.summary=false;
    if (!route.note && route.from && route.to) {
      const from=pool(route.from),to=pool(route.to);
      route.note=from.id===to.id ? 'The sequence regenerates '+from.name+'.' :
        from.name+' ('+from.location+') → '+to.name+' ('+to.location+').';
    }
  }
  return routes;
}

// Relate the selected pool to its own compartment, including secondary
// participants. A shared cycle stroke may stand for several distinct reactions.
function annotate(reactions,routes) {
  const pathways=new Map(), uses=new Map(), notes={};
  const regulationNotes={
    pfk2Hep:'In the liver, phosphorylation of PFKFB1 by protein kinase A inhibits its kinase activity and reduces production of fructose 2,6-bisphosphate.',
    fbp2Hep:'Phosphorylation by protein kinase A activates the phosphatase activity of hepatic PFKFB1, promoting hydrolysis of fructose 2,6-bisphosphate.',
    cps1:'CPS I requires N-acetylglutamate to synthesize carbamoyl phosphate from ammonium and bicarbonate in the mitochondrial matrix.',
  };
  const descriptions={
    gk:'Phosphorylation retains glucose in the cytosolic glucose 6-phosphate pool, which feeds glycolysis, the pentose phosphate pathway and glycogen synthesis.',
    pfk:'PFK-1 uses ATP to convert fructose 6-phosphate to fructose 1,6-bisphosphate. FBPase-1 provides the gluconeogenic bypass.',
    cyp7a1:'Hydroxylation at carbon 7 starts the classic bile acid pathway. The product supplies both the cholate and chenodeoxycholate branches.',
    cyp8b1:'Adding the 12α-hydroxyl group directs the intermediate toward cholate.',
    hmgcr:'Reduction of HMG-CoA to mevalonate consumes two NADPH and releases CoA.',
    betaThiolase:'CoA cleaves a 3-ketoacyl-CoA to release acetyl-CoA and an acyl chain two carbons shorter. The equation shows the first round.',
    fasCond:'The acetyl and malonyl groups condense with release of CO₂. Later rounds add two carbons to the growing acyl chain.',
    fasTE:'Hydrolysis releases palmitate from the carrier protein at the end of the synthesis cycle.',
    acc:'Carboxylation of acetyl-CoA supplies malonyl-CoA for chain elongation. Malonyl-CoA also inhibits CPT I.',
    cps1:'Ammonium and bicarbonate supply the nitrogen and carbon of carbamoyl phosphate. This mitochondrial step consumes two ATP.',
    arg1:'Hydrolysis of arginine releases urea and regenerates ornithine for the next turn of the cycle.',
    aprt:'Adenine accepts the phosphoribosyl group of PRPP to form AMP and release pyrophosphate.',
    adk:'Adenylate kinase exchanges one ATP and one AMP for two ADP molecules.',
    mutR:'Moving the phosphate from C1 to C5 returns ribose from nucleoside breakdown to the pentose phosphate pool.',
    ndkCTP:'Phosphate transfer between ATP and CDP replenishes CTP.',
    cmpk:'CMP accepts a phosphate from ATP to form CDP, which can be phosphorylated again to CTP.',
    mthfd:'This net conversion connects methylene-THF and formyl-THF while exchanging reducing equivalents with NADP⁺.',
    nags:'Acetylation of glutamate produces N-acetylglutamate, the activator of carbamoyl phosphate synthetase I.',
    gls:'Hydrolysis of glutamine releases ammonium in the mitochondrial matrix and leaves glutamate.',
    asns:'Glutamine provides the amide nitrogen for conversion of aspartate to asparagine.',
    gs:'Glutamine synthetase captures ammonium by coupling glutamate amidation to ATP hydrolysis.',
    csad:'Decarboxylation of cysteinesulfinate releases CO₂ and forms hypotaurine, the precursor of taurine.',
    ornTransaminase:'Ornithine transfers nitrogen to α-ketoglutarate, connecting the ornithine and proline pathways.',
    gpdM:'Enzyme-bound FAD relays electrons from glycerol 3-phosphate to the mitochondrial quinone pool.',
  };
  for (const route of Object.values(routes)) {
    for (const key of Object.keys(route.steps)) {
      if (!pathways.has(key)) pathways.set(key,[]);
      pathways.get(key).push(route.name);
    }
  }
  for (const [key,r] of Object.entries(reactions)) {
    if (regulationNotes[key]) r.regulation=r.regulation.map(entry=>({
      ...entry,description:entry.description || regulationNotes[key],
    }));
    if (enzymeCodes[key]) r.ec ||= enzymeCodes[key];
    if (key.startsWith('fas')) r.ec ||= '2.3.1.85 (system)';
    const sources=r.source.split(/;\s*/);
    r.source=sources.filter(s=>!s.startsWith('https://')).join('; ');
    const links=new Set([r.url,...sources.filter(s=>s.startsWith('https://'))].filter(Boolean));
    if (!links.size && r.ec) links.add('https://enzyme.expasy.org/EC/'+r.ec.split(' ')[0]);
    [r.url,...r.moreUrls]=links;
    const paths=pathways.get(key) || [];
    if (!r.description) {
      const transfer=r.tone==='transport';
      const sites=[...new Set(r.backbone.map(k=>pool(k).location))];
      const context=paths.length?'Part of '+paths.slice(0,2).join(' and ')+'.':'';
      r.description=r.note || descriptions[key] || (transfer && sites.length===2
        ? sites.join(' '+r.direction+' ')+'.' : context);
    }
    for (const id of Object.keys(r.terms)) {
      if (!uses.has(id)) uses.set(id,new Set());
      const related=uses.get(id);
      if (r.backbone.includes(id)) for (const path of paths) related.add(path);
    }
  }
  const roles={
      trx:'Reduced thioredoxin supplies reducing equivalents to ribonucleotide reductase.',
      trxox:'Thioredoxin becomes oxidized as it transfers reducing equivalents to ribonucleotide reductase.',
      etf:'Electron-transferring flavoprotein accepts electrons from mitochondrial dehydrogenases.',
      etfh2:'Reduced electron-transferring flavoprotein carries electrons from acyl-CoA oxidation.',
      acp:'Acyl carrier protein holds the growing fatty acid chain during synthesis.',
      atp:'ATP transfers phosphoryl groups and couples energy release to other reactions.',
      adp:'ADP accepts a phosphoryl group to form ATP.',
      nad:'NAD⁺ accepts a hydride to form NADH.',nadh:'NADH donates a hydride and returns to NAD⁺.',
      nadp:'NADP⁺ accepts a hydride to form NADPH.',nadph:'NADPH supplies reducing equivalents for biosynthesis and redox reactions.',
      coa:'Coenzyme A carries acyl groups in thioester bonds.',
      pi:'Inorganic phosphate participates in phosphorylation, hydrolysis and phosphorolysis.',
      ppi:'Pyrophosphate is released in many nucleotide-dependent activation reactions.',
      h:'A proton. Its compartment matters in coupled membrane transport.',
      h2o:'Water participates in hydrolysis, hydration and dehydration reactions.',
      o2:'Molecular oxygen is consumed in oxidation and oxygenation reactions.',
      co2:'Decarboxylation releases carbon dioxide from a carbon skeleton.',
      hco3:'Bicarbonate provides carbon for carboxylation and carbamoyl phosphate synthesis.',
      gtp:'GTP supplies a transferable phosphoryl group.',
      gdp:'GDP can accept a phosphoryl group to regenerate GTP.',
      ctp:'CTP activates lipid precursors through cytidylyl transfer.',
      acetone:'Decarboxylation of acetoacetate releases acetone and CO₂.',
      nag:'N-acetylglutamate activates carbamoyl phosphate synthetase I in the urea cycle.',
      asn:'Asparagine synthetase makes asparagine from aspartate using glutamine as the nitrogen donor.',
      taurine:'Bile acyl-CoA conjugation with taurine yields taurocholate or taurochenodeoxycholate.',
      hypotaurine:'Oxidation of hypotaurine produces taurine.',
  };
  Object.assign(notes,{
    'cholesterol.c':'Cholesterol from sterol synthesis or lysosomal export can enter bile acid synthesis or be esterified for storage and lipoprotein export.',
    'cholesterol.ly':'Lysosomal hydrolysis frees cholesterol from lipoprotein esters. NPC-dependent transport moves it to the cytosolic pool.',
    'glc.c':'Glucose exchanges with the blood and enters metabolism through glucokinase. Glucose released from the ER also returns to this pool.',
    'g6p.c':'Glucose 6-phosphate connects glycolysis, glycogen turnover and the pentose phosphate pathway. Transfer to the ER supports glucose release.',
    'pyr.c':'Pyruvate links glycolysis to lactate and alanine metabolism. Mitochondrial uptake supplies oxidation or glucose synthesis.',
    'pyr.m':'Pyruvate dehydrogenase produces acetyl-CoA. Pyruvate carboxylase instead supplies oxaloacetate.',
    'accoa.m':'This pool connects pyruvate and fatty acid oxidation with citrate formation and ketogenesis.',
    'accoa.c':'Cytosolic acetyl-CoA supplies fatty acid and sterol synthesis. ATP citrate lyase releases it from citrate.',
    'urea.b':'Urea leaves the cytosol for the blood after arginase cleaves arginine.',
    'gln.b':'Blood supplies glutamine to the cytosolic pool.',
    'gln.m':'Matrix glutaminase releases ammonium and glutamate from glutamine.',
    'ammonium.b':'Blood supplies ammonia to the hepatocyte. The equation represents the ammonium form.',
    'ammonium.c':'Glutamine synthetase incorporates ammonium into glutamate to form glutamine.',
    'acac.b':'Acetoacetate exchanges with the cytosol through proton-coupled transport.',
    'aacoa.c':'Two acetyl-CoA molecules condense to provide the four-carbon precursor for cytosolic HMG-CoA.',
    'hmgcoa.c':'HMG-CoA reductase converts this cytosolic pool to mevalonate for sterol synthesis.',
    'hmgcoa.m':'HMG-CoA lyase releases acetoacetate and acetyl-CoA during ketogenesis.',
  });
  for (const [id,paths] of uses) {
    const p=pool(id);
    const contexts=[...paths].slice(0,2);
    notes[id] ||= roles[p.chemical] || (contexts.length?'Mapped in '+contexts.join(' and ')+'.':undefined);
  }
  return notes;
}

export function finishedHepatocyte(base) {
  registerChemicals();
  const streets={}, reactions={};
  for (const [id,segments] of Object.entries(parts)) {
    const sorted=[...segments].sort((a,b)=>b.length-a.length);
    const [main,...extra]=sorted;
    streets[id]={...main,extra,caption:[.5,main.site?.[1]>0?-18:18],
      junctions:[...new Map(segments.flatMap(p=>p.junctions || []).map(p=>[p.join(),p])).values()],
      bridgeGaps:segments.flatMap(p=>p.bridgeGaps || [])};
  }
  for (const [id,representative] of Object.entries(representatives)) {
    (streets[representative].represents ??= []).push(id);
    streets[id]={representedBy:representative,d:streets[representative].d};
  }
  for (const [id,s] of Object.entries(streets)) {
    const raw=model.reactions[id], prior=base.reactions[id];
    const symbolic=raw.status==='polymer-topology';
    const tone=raw.tone || (/Trim|Transfer|Hydrolyze/.test(id)?'cat':'ana');
    const r={...raw,short:raw.short || raw.name,tone,symbolic,regulation:raw.regulation || []};
    if (s.paired) r.direction='⇌';
    if (r.reverse===true) r.reverse=id==='satC4Thiolase'?'ana':tone;
    if (prior?.backbonePairs && prior.backbonePairs.every(([a,b])=>r.terms[a]<0 && r.terms[b]>0)) {
      r.backbonePairs=prior.backbonePairs;
      r.explicitBackbone=prior.explicitBackbone;
    }
    r.uncertain=prior ? Boolean(prior.uncertain) : r.status==='qualified';
    if (symbolic) {
      const residue=Object.keys(representatives).find(k=>representatives[k]===id);
      if (residue) r.regulation=model.reactions[residue].regulation;
    }
    reactions[id]=r;
  }
  for (const [id,s] of Object.entries(streets)) if (s.represents) reactions[id].variants=s.represents;
  const routes=buildRoutes(base,reactions);
  const geography={nodes,streets,landmarks,annotations:{},contours:plate.contours,extent:plate.extent,
    guides:plate.guides,representatives,plateScale:scale,
    regions:Object.fromEntries(Object.entries(regions).map(([id,bounds])=>[id,bounds.map(x=>x*scale)]))};
  geography.prepare=()=>{ placeLabels(geography,reactions); delete geography.prepare; };
  const poolNotes=annotate(reactions,routes);
  return {...base,geography,routes,reactions,structures,poolNotes};
}
