import {hepaticPoolNotes} from './hepatocyte-inspector.mjs';
import {pathwayNames,pathwayRole} from './hepatocyte-pathways.mjs';
import enzymeCodes from './hepatocyte-ec.json' with {type:'json'};
import model from '../illustrations/hepatocyte/hepatocyte-topology.json' with {type:'json'};
import {additionalChemicals, chemicals, compartments} from './chemistry.mjs';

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

function buildRoutes(reactions) {
  const routes={};
  for (const [id,entry] of Object.entries(model.pathways)) {
    for (const key of Object.keys(entry.steps)) {
      if (!reactions[key]) throw Error(id+' refers to unknown reaction '+key);
    }
    routes[id]={...entry};
  }
  addDistricts(routes);
  // These summaries refer to the actual extent of the hepatic calculation.
  const explanations={
    nitrogenDisposal:'Glutaminase releases one ammonium ion from glutamine. That nitrogen and a second nitrogen from aspartate leave in one urea molecule. The cycle regenerates ornithine.',
    taurineBile:'Cysteine oxidation and decarboxylation produce hypotaurine, which is oxidized to taurine. The sequence supplies one taurine for conjugation with a bile acid. Conjugation is a separate step.',
    pterinTurnover:'Phenylalanine hydroxylase uses O₂ and tetrahydrobiopterin to produce tyrosine. Recycling the oxidized pterin consumes one NADH per tyrosine formed.',
    beta:'Seven rounds shorten one matrix palmitoyl-CoA to eight acetyl-CoA. The shared four-step loop represents all 28 reactions. Seven NADH and seven reduced ETF give 28 potential ATP equivalents. Activation and the TCA cycle are separate.',
    cycle:'One acetyl-CoA yields two CO₂, three NADH, one QH₂ and one GTP. Succinate dehydrogenase transfers electrons through its bound FAD to quinone. Oxaloacetate is regenerated.',
    pentoseReturn:'Three ribulose 5-phosphates supply one ribose and two xylulose phosphates. Two transketolase transfers and transaldolase return two fructose 6-phosphates and one glyceraldehyde 3-phosphate to glycolysis.',
    purine:'PRPP supplies the ribose scaffold for IMP. Aspartate contributes nitrogen and formyl-THF supplies two one-carbon units. The AMP branch uses aspartate and GTP. The GMP branch uses glutamine and ATP.',
    sterols:'Six mevalonates supply the activated isoprene units for squalene synthesis. Epoxidation and cyclization give one lanosterol.',
    cholesterol:'Lanosterol undergoes demethylation, isomerization and reduction. The last step reduces desmosterol to cholesterol in the Bloch pathway.',
    gluconeogenesis:'Two cytosolic lactates supply pyruvate and cytosolic NADH. Glucose synthesis uses four ATP and two GTP. ER glucose 6-phosphate hydrolysis provides free glucose.',
  };
  for (const [key,text] of Object.entries(explanations)) routes[key].about=text;
  const branches={
    purineSalvage:'APRT converts adenine to AMP. HGPRT uses hypoxanthine or guanine to make IMP or GMP. All three transfers use PRPP.',
    pyrimidineNucleosideSalvage:'Phosphorylation recovers UMP from uridine, CMP from cytidine and dTMP from thymidine.',
    nucleotideReduction:'Ribonucleotide reductase supplies deoxyribonucleotides. The thymidine branch passes through dUMP and uses a folate donor to form dTMP.',
  };
  for (const [key,note] of Object.entries(branches)) Object.assign(routes[key],{note,summary:false,collection:true});
  for (const [id,route] of Object.entries(routes)) {
    const name=pathwayNames[id];
    if (name && name!==route.name) {
      route.aliases=[route.aliases,route.name].filter(Boolean).join(' ');
      route.name=name;
    }
    const steps=Object.keys(route.steps).map(k=>reactions[k]);
    const sites=[...new Set(steps.map(r=>compartments[r.location]))];
    route.region ||= sites.join(' · ');
    route.tone ||= pathwayRole(id,route.steps,reactions);
    route.cycle ||= ['cycle','urea','folateCycle','methionineCycle','beta','perox',
      'oddBeta','oddBeta15','oddBetaToTCA','palmitateOxidation','unsaturatedMono','unsaturatedPoly'].includes(id);
    if (route.status==='polymer-topology' || steps.some(r=>r.symbolic)) route.summary=false;
    if (!route.note && route.from && route.to) {
      const from=model.pools[route.from],to=model.pools[route.to];
      route.note=route.from===route.to ? 'The sequence regenerates '+from.name+'.' :
        from.name+' ('+from.location+') → '+to.name+' ('+to.location+').';
    }
  }
  return routes;
}

// Relate the selected pool to its own compartment, including secondary
// participants. A shared cycle stroke may stand for several distinct reactions.
function annotate(reactions) {
  const regulationNotes={
    pfk2Hep:'In the liver, phosphorylation of PFKFB1 by protein kinase A inhibits its kinase activity and reduces production of fructose 2,6-bisphosphate.',
    fbp2Hep:'Phosphorylation by protein kinase A activates the phosphatase activity of hepatic PFKFB1, promoting hydrolysis of fructose 2,6-bisphosphate.',
    cps1:'CPS I requires N-acetylglutamate to synthesize carbamoyl phosphate from ammonium and bicarbonate in the mitochondrial matrix.',
  };
  const descriptions={
    satC4Thiolase:'Cleaves acetoacetyl-CoA with CoA to give two acetyl-CoA. Ketogenesis uses the reverse condensation.',
    glnMatrix:'Supplies matrix glutamine for glutaminase in periportal nitrogen disposal. The net transfer leaves the carrier and coupling open.',
    ammonMatrix:'Represents net ammonia delivery for matrix carbamoyl phosphate synthesis. Local deamination also supplies ammonium. The transport mechanism remains open.',
    txnrd1:'Transfers reducing equivalents from NADPH to oxidized thioredoxin, replenishing the reductant for ribonucleotide reductase.',
    gsr:'Reduces glutathione disulfide to two glutathione molecules at the expense of one NADPH.',
    gpx1:'Reduces hydrogen peroxide to water using two molecules of reduced glutathione.',
    shmt2:'Interconverts serine and glycine with the matrix folate pool. In reverse, glycine accepts the one-carbon unit released by glycine cleavage.',
    eciMono:'Converts the cis-Δ³ intermediate from oleate to a trans-Δ² substrate for hydration, bypassing one ETF reduction.',
    eciLin12:'Moves the cis-Δ³ bond to trans-Δ² while preserving the second double bond for the subsequent reductase bypass.',
    eciPoly:'Converts the trans-Δ³ product of dienoyl-CoA reductase to the trans-Δ² substrate for hydration.',
    decr:'Uses NADPH to reduce the conjugated C₁₀ diene to a trans-Δ³ enoyl-CoA before isomerization.',
    linC10DH:'Introduces a second double bond and reduces ETF. The conjugated diene requires NADPH-dependent reductase before hydration.',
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
  for (const prefix of ['oleoyl','linoleoyl']) {
    for (const [suffix,text] of Object.entries({
      Activation:'Activates the incoming unsaturated fatty acid as its CoA thioester. ATP cleavage to AMP and pyrophosphate costs two ATP equivalents.',
      CPT1:'Transfers the unsaturated acyl group from CoA to carnitine on the cytosolic face of the outer mitochondrial membrane.',
      Outer:'Gives the acylcarnitine access to the intermembrane space before inner-membrane exchange.',
      CACT:'Imports acylcarnitine across the inner membrane in exchange for one matrix carnitine.',
      CPT2:'Transfers the acyl group onto matrix CoA and releases carnitine for exchange.',
    })) descriptions[prefix+suffix]=text;
  }
  // Explanations for newly integrated steps. Keep the original register's
  // mechanism qualifiers in Model and map, separate from the overview.
  const introductions={
    peroxImport:'Peroxisomal ABC transporters deliver acyl groups for chain shortening. The route uses palmitoyl-CoA as a representative substrate.',
    oleoylUptake:'Oleate enters the hepatocyte for activation to oleoyl-CoA. The uptake step groups the routes of entry.',
    linoleoylUptake:'Linoleate enters the hepatocyte for activation to linoleoyl-CoA. The uptake step groups the routes of entry.',
    piOuter:'Inorganic phosphate crosses the outer membrane through aqueous channels. The inner membrane phosphate carrier then supplies ATP synthesis.',
    glycinePerox:'Glycine supplies the amino group for bile acid conjugation. Delivery to the conjugating enzyme is shown as a net transfer.',
    taurinePerox:'Taurine supplies the amino group for bile acid conjugation. Delivery to the conjugating enzyme is shown as a net transfer.',
    glyMatrix:'Glycine enters the matrix for one-carbon metabolism. Cleavage supplies a one-carbon unit that can be used to make serine.',
    glycineCleavage:'The glycine cleavage system releases CO₂ and ammonium and transfers the remaining carbon to tetrahydrofolate. NAD⁺ accepts the reducing equivalents.',
    qdpr:'Dihydropteridine reductase uses NADH to regenerate tetrahydrobiopterin. Recycling this cofactor supports the conversion of phenylalanine to tyrosine.',
  };
  const phaseNotes={
    Dehydrogenase:'Introduces a trans-Δ² bond and transfers one electron pair to ETF.',
    Hydratase:'Adds water across the trans-Δ² bond, forming the 3-hydroxyacyl intermediate.',
    HydroxyDH:'Oxidizes the 3-hydroxyacyl intermediate to a 3-ketoacyl-CoA and reduces NAD⁺.',
    Thiolase:'Cleaves the 3-ketoacyl-CoA with CoA, releasing acetyl-CoA and an unsaturated chain two carbons shorter.',
  };
  for (const [key,r] of Object.entries(reactions)) {
    const repeat=key.match(/^(ole|lin)C(\d+)(Dehydrogenase|Hydratase|HydroxyDH|Thiolase)$/);
    if (repeat) r.description=phaseNotes[repeat[3]]+' The '+repeat[2]+'-carbon substrate derives from '+(repeat[1]==='ole'?'oleate.':'linoleate.');
    if (regulationNotes[key]) r.regulation=r.regulation.map(entry=>({
      ...entry,description:entry.description || regulationNotes[key],
    }));
    if (introductions[key]) r.about=introductions[key];
    if (enzymeCodes[key]) r.ec ||= enzymeCodes[key];
    if (key.startsWith('fas')) r.ec ||= '2.3.1.85 (system)';
    const sources=r.source.split(/;\s*/);
    r.source=sources.filter(s=>!s.startsWith('https://')).join('; ');
    const links=new Set([r.url,...sources.filter(s=>s.startsWith('https://'))].filter(Boolean));
    if (!links.size && r.ec) links.add('https://enzyme.expasy.org/EC/'+r.ec.split(' ')[0]);
    [r.url,...r.moreUrls]=links;
    // Authored text only. Membership in pathways is already listed below the
    // About paragraph, and a transport's two compartments are its subtitle.
    if (!r.description) r.description=r.note || descriptions[key];
  }
  return {
    ...hepaticPoolNotes(),
    'bh2.c':'The quinonoid product of phenylalanine hydroxylation and dehydration. QDPR regenerates tetrahydrobiopterin with NADH.',
    'gln.m':'Matrix glutamine supplies glutaminase in periportal nitrogen disposal. Perivenous glutamine synthetase scavenges residual ammonium in a different hepatic zone.',
  };
}

// Only the versioned register supplies chemistry and eligibility. This also
// works in a headless client with no stations, plate or presentation choices.
export function hepatocyteModel() {
  registerChemicals();
  const reactions={};
  for (const [id,raw] of Object.entries(model.reactions)) {
    const symbolic=raw.status==='polymer-topology';
    const tone=raw.tone || (/Trim|Transfer|Hydrolyze/.test(id)?'cat':'ana');
    reactions[id]={...raw,short:raw.short || raw.name,tone,symbolic,
      uncertain:raw.status==='qualified',regulation:raw.regulation || []};
  }
  const routes=buildRoutes(reactions);
  const poolNotes=annotate(reactions);
  return {id:'liver',reactions,routes,pools:model.pools,poolNotes};
}
