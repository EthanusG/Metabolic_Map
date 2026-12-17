// Names for the hepatocyte presentation only. The register supplies the
// default title. Its free-text search hints also contain substrates, pathway
// names and mechanisms and are deliberately never split into synonyms.
//
// Each tuple gives one preferred title (null retains the register name),
// established alternative names / short forms, and optional step context.
// The activity of a multifunctional protein is distinct from its other
// activities. Keep the protein or reaction phase in the subtitle in that case.
const names={
  gk:[null,['Hexokinase IV','HK4','GCK']],
  pgi:['Phosphoglucose isomerase',['Glucose-6-phosphate isomerase','Phosphohexose isomerase','PGI','GPI']],
  pfk:[null,['PFK-1','PFK','PFKL']],
  ald:['Aldolase B',['Fructose-bisphosphate aldolase B','Aldolase','ALDOB'],'Fructose 1,6-bisphosphate'],
  aldoB:[null,['Fructose-bisphosphate aldolase B','Aldolase','ALDOB'],'Fructose 1-phosphate'],
  tpi:['Triosephosphate isomerase',['TPI','TIM']],
  gapdh:[null,['GAPDH','GAP dehydrogenase']],
  eno:[null,['Phosphopyruvate hydratase']], pgk:[null,['PGK']], pgm:[null,['PGAM','PGM']], pk:[null,['PK','PKLR']],
  vdac:['Voltage-dependent anion channel',['VDAC','Outer membrane porin']],
  mpc:[null,['MPC']],
  pdh:[null,['PDH complex','PDC']],
  cs:[null,['CS']],
  aco:['Aconitase',['Aconitate hydratase','ACO2'],'Citrate dehydration'],
  acoHydrate:['Aconitase',['Aconitate hydratase','ACO2'],'cis-Aconitate hydration'],
  idh:['Isocitrate dehydrogenase',['IDH3','NAD⁺-dependent isocitrate dehydrogenase'],'NAD⁺-dependent'],
  ogdh:['α-Ketoglutarate dehydrogenase complex',['2-Oxoglutarate dehydrogenase complex','α-KG dehydrogenase','KGDH complex','OGDH complex']],
  scs:['Succinyl-CoA synthetase',['Succinate–CoA ligase','SCS'],'GDP/GTP-linked'],
  sdh:[null,['Complex II','Succinate–ubiquinone oxidoreductase','SDH']],
  fum:['Fumarase',['Fumarate hydratase','FH']], fumc:['Fumarase',['Fumarate hydratase','FH']],
  mdh:[null,['MDH2','MDH']], mdhc:['Malate dehydrogenase',['MDH1','MDH']],
  ldh:[null,['LDH']], alt:[null,['Alanine transaminase','Glutamate–pyruvate transaminase','ALT','GPT']],
  g6pd:[null,['G6PD','G6P dehydrogenase']], pgls:[null,['PGLS']], pgd:[null,['6PGD','PGD','6PG dehydrogenase']],
  rpi:[null,['RPI','RPIA']], rpe:[null,['RPE']],
  tkt1:['Transketolase',['TKT'],'First transfer'], tkt2:['Transketolase',['TKT'],'Second transfer'],
  taldo:[null,['TALDO1']],
  prs:['PRPP synthetase',['Ribose-phosphate diphosphokinase','PRPP synthase','PRPS']],
  pc:[null,['PC']], glut:['GLUT2',['Glucose transporter 2','SLC2A2']],
  mct:['Monocarboxylate transporter',['MCT'],'Lactate–proton cotransport'],
  fbpase:[null,['FBPase-1','FBP1']], pgmut:[null,['PGM1']],
  pfk2Hep:['Phosphofructokinase-2',['PFK-2','6-Phosphofructo-2-kinase','PFKFB1'],'Kinase activity'],
  fbp2Hep:['Fructose-2,6-bisphosphatase',['FBPase-2','PFKFB1'],'Phosphatase activity'],
  khk:['Fructokinase',['Ketohexokinase','KHK']], triokinase:[null,['Triose kinase','TKFC']],
  galk:[null,['GALK1']], galt:[null,['GALT']], gale:[null,['GALE']],
  g6pc:[null,['G6Pase','G6PC1']],
  g6pt:['Glucose-6-phosphate transporter',['G6PT','Glucose-6-phosphate translocase','SLC37A4'],'Glucose 6-phosphate/phosphate exchange'],
  pckm:['Phosphoenolpyruvate carboxykinase',['PEPCK','Mitochondrial PEPCK','PEPCK-M','PCK2']],
  pckc:['Phosphoenolpyruvate carboxykinase',['PEPCK','Cytosolic PEPCK','PEPCK-C','PCK1']],
  ugp:[null,['UTP–glucose-1-phosphate uridylyltransferase','UGP2']],
  gys:[null,['GYS2'],'Glycogen pool'], pyg:[null,['PYGL'],'Glycogen pool'],
  gde:['Glycogen debranching enzyme',['AGL','Glycogen debrancher'],'α(1→6) hydrolysis in the glycogen pool'],
  glycogeninPrime:['Glycogenin',['Glycogenin-2','GYG2'],'Autoglucosylation and priming'],
  glycogenExtend:['Glycogen synthase',['GYS2'],'α(1→4) elongation'],
  glycogenBranch:['Glycogen branching enzyme',['Amylo-(1,4→1,6)-transglycosylase','GBE1'],'α(1→6) transfer'],
  glycogenTrim:['Glycogen phosphorylase',['PYGL'],'Approach to a branch'],
  glycogenTransfer:['Glycogen debranching enzyme',['AGL','Glycogen debrancher'],'Oligosaccharide transferase activity'],
  glycogenHydrolyze:['Glycogen debranching enzyme',['AGL','Glycogen debrancher'],'α(1→6) glucosidase activity'],

  gs:[null,['Glutamate–ammonia ligase','GS','GLUL']], gls:[null,['GLS2']],
  gdh:[null,['GDH','GLUD1']],
  astc:['Aspartate aminotransferase',['Aspartate transaminase','Glutamate–oxaloacetate transaminase','AST','GOT1']],
  astm:['Aspartate aminotransferase',['Aspartate transaminase','Glutamate–oxaloacetate transaminase','AST','GOT2']],
  cps1:[null,['CPS I','CPS1']], otc:[null,['Ornithine carbamoyltransferase','OTC']],
  ass1:[null,['ASS1']], asl:[null,['Argininosuccinase','ASL']], arg1:[null,['Arginase 1','ARG1']],
  ornCarrier:['Ornithine translocase',['ORNT1','SLC25A15'],'Ornithine/citrulline exchange'],
  pcc:[null,['PCC']], mcee:[null,['Methylmalonyl-CoA racemase','MCEE']], mcm:[null,['MCM','MMUT']],
  ppat:['Glutamine–PRPP amidotransferase',['Amidophosphoribosyltransferase','PRPP amidotransferase','PPAT']],
  gars:[null,['Glycinamide ribonucleotide synthetase'],'GART'],
  gart:[null,['Glycinamide ribonucleotide transformylase'],'GART'],
  airs:[null,['Aminoimidazole ribonucleotide synthetase'],'GART'],
  fgams:[null,['Formylglycinamidine ribonucleotide synthase','PFAS']],
  airc:[null,['Aminoimidazole ribonucleotide carboxylase'],'PAICS'],
  saicars:[null,['Phosphoribosylaminoimidazolesuccinocarboxamide synthetase'],'PAICS'],
  atic1:[null,['AICAR formyltransferase'],'ATIC'], atic2:[null,['Inosine monophosphate cyclohydrolase'],'ATIC'],
  adss:[null,['ADSS']], adsl1:['Adenylosuccinate lyase',['ADSL','Adenylosuccinase','SAICAR lyase'],'SAICAR cleavage'],
  adsl2:[null,['ADSL','Adenylosuccinase'],'Adenylosuccinate cleavage'],
  adk:[null,['Myokinase','AK']], impdh:[null,['IMPDH']], gmps:[null,['GMP synthase','GMPS']],
  gmk:[null,['GMP kinase','GUK1']], aprt:[null,['APRT']],
  hgprtH:['Hypoxanthine–guanine phosphoribosyltransferase',['HGPRT','HPRT1'],'Hypoxanthine salvage'],
  hgprtG:['Hypoxanthine–guanine phosphoribosyltransferase',['HGPRT','HPRT1'],'Guanine salvage'],
  ada:[null,['ADA']], gdase:[null,['Guanase','GDA']],
  pnpI:[null,['PNP'],'Inosine'], pnpG:['Purine nucleoside phosphorylase',['PNP'],'Guanosine'],
  xdh1:['Xanthine dehydrogenase',['Xanthine oxidoreductase','XDH','XOR'],'Hypoxanthine oxidation'],
  xdh2:['Xanthine dehydrogenase',['Xanthine oxidoreductase','XDH','XOR'],'Xanthine oxidation'],
  cad1:['Carbamoyl phosphate synthetase II',['CPS II','CPS2'],'CAD'],
  cad2:['Aspartate transcarbamylase',['Aspartate carbamoyltransferase','ATCase'],'CAD'],
  cad3:['Dihydroorotase',['DHOase'],'CAD'], dhodh:[null,['DHODH']],
  umps1:[null,['OPRT'],'UMP synthase'], umps2:[null,['Orotidine 5′-phosphate decarboxylase','OMPDC'],'UMP synthase'],
  umpk:['UMP–CMP kinase',['CMPK1','UMP kinase'],'UMP'], cmpk:['UMP–CMP kinase',['CMPK1','CMP kinase'],'CMP'],
  ctps:[null,['CTP synthase','CTPS']], mutR:[null,['Phosphoglucomutase 2','PGM2']],
  uridineKinase:['Uridine–cytidine kinase',['UCK','Uridine kinase'],'Uridine'],
  uckC:['Uridine–cytidine kinase',['UCK','Cytidine kinase'],'Cytidine'],
  tk1Salvage:['Thymidine kinase 1',['TK1','Cytosolic thymidine kinase']],
  dpyd:[null,['DPD','DPYD'],'Uracil pathway'], dpydT:['Dihydropyrimidine dehydrogenase',['DPD','DPYD'],'Thymine pathway'],
  dpys:[null,['DPYS'],'Uracil pathway'], dpysT:['Dihydropyrimidinase',['DPYS'],'Thymine pathway'],
  upb:[null,['UPB1'],'Uracil pathway'], upbT:['β-Ureidopropionase',['UPB1'],'Thymine pathway'],
  dut:['dUTPase',['dUTP diphosphatase','DUT']], tyms:[null,['TS','TYMS']], tmpk:[null,['dTMP kinase','DTYMK']],
  dhfr:[null,['DHFR']], cytidineDeaminase:[null,['CDA']], thymidinePhos:[null,['TYMP']],
  deoxyPGM:[null,['Phosphodeoxyribomutase','PGM2']], upp:[null,['UPase']],
  deoxyAldolase:[null,['DERA']], mthfd:['MTHFD1',['Cytosolic C1-tetrahydrofolate synthase'],'Dehydrogenase and cyclohydrolase activities'],
  shmt:[null,['SHMT','SHMT1','cSHMT','Glycine hydroxymethyltransferase']],
  shmt2:['Serine hydroxymethyltransferase',['SHMT','SHMT2','mSHMT','Glycine hydroxymethyltransferase']],
  phgdh:[null,['PHGDH']], psat:[null,['PSAT1']], psph:[null,['PSPH']],
  glycineCleavage:['Glycine cleavage system',['Glycine decarboxylase complex','GCS']],

  acl:[null,['ATP-citrate synthase','Citrate cleavage enzyme','ACL','ACLY']], acc:[null,['ACC','ACC1','ACACA']],
  gpd:[null,['GPD1','Cytosolic glycerol-3-phosphate dehydrogenase']],
  gpdM:['Glycerol-3-phosphate dehydrogenase',['GPD2','Mitochondrial glycerol-3-phosphate dehydrogenase']],
  glyk:[null,['GK']], glycerolBlood:['Aquaporin-9',['AQP9'],'Glycerol uptake'],
  gpat:[null,['GPAT']], agpat:[null,['1-Acylglycerol-3-phosphate acyltransferase','AGPAT']],
  pap:[null,['Lipin','PAP']], dgat:[null,['DGAT']], atgl:[null,['ATGL','PNPLA2']],
  hsl:[null,['HSL','LIPE']], mgl:[null,['MGL','MAGL','MGLL']],
  hmg2:['HMG-CoA synthase',['HMGCS2']], hmg1:['HMG-CoA synthase',['HMGCS1']],
  hmgcl:[null,['HMGCL']], hmgcr:[null,['HMGCR']], bdh:[null,['BDH1']],
  thioSterol:['Acetyl-CoA acetyltransferase',['Acetoacetyl-CoA thiolase','Thiolase','ACAT2']],
  mvk:[null,['MVK']], pmvk:[null,['PMVK']], mvd:[null,['Diphosphomevalonate decarboxylase','MVD']],
  idi:[null,['IPP isomerase','IDI']],
  gpps:['Farnesyl diphosphate synthase',['Farnesyl pyrophosphate synthase','FDPS'],'Geranyl diphosphate formation'],
  fpps:[null,['Farnesyl pyrophosphate synthase','FDPS'],'Farnesyl diphosphate formation'],
  sqs:[null,['SQS','FDFT1']], sqle:[null,['Squalene epoxidase','SQLE']], lss:[null,['Oxidosqualene cyclase','LSS']],
  chka:[null,['CHKA']], pcyt1:[null,['Phosphocholine cytidylyltransferase','CCT','PCYT1']],
  pcyt2:[null,['Phosphoethanolamine cytidylyltransferase','ECT','PCYT2']],
  chpt:[null,['CHPT1']], ethanolamineKinase:['Ethanolamine kinase',['ETNK']],
  scd:[null,['Δ9 desaturase','SCD']], elovl:['Fatty acid elongation',[],'ER · C₁₆ to C₁₈'],
  cyp51:[null,['CYP51A1']], tm7sf2:[null,['TM7SF2']], ebp:[null,['Emopamil-binding protein','EBP']], sc5d:[null,['SC5D']],
  dhcr7:[null,['DHCR7']], dhcr24:[null,['Sterol Δ24-reductase','DHCR24']],
  cyp7a1:[null,['CYP7A1']], soat:[null,['Acyl-CoA:cholesterol acyltransferase','SOAT']],
  peroxThiolase:[null,['3-Oxoacyl-CoA thiolase','ACAA1']],
  peroxHydroxy:[null,['3-Hydroxyacyl-CoA DH']],
  peroxCatalase:[null,['CAT']], peroxDehydrogenase:[null,['ACOX1']],
  hsd3b7:[null,['HSD3B7']], cyp8b1:[null,['CYP8B1']],
  ceh:['Neutral cholesteryl ester hydrolase',['Neutral cholesterol esterase','CEH']],
  ldlr:['LDL receptor',['LDLR'],'LDL uptake'], lipa:[null,['LAL','LIPA']],
  srbi:['Scavenger receptor class B type I',['SR-BI','SCARB1'],'HDL cholesteryl ester uptake'],
  decr:[null,['DECR1']],
  cers:['Ceramide synthase',['CerS'],'Representative C₁₆ species'],
  pemt:['Phosphatidylethanolamine methyltransferase',['PEMT'],'Three methyl transfers'],
  ptdss1:[null,['PSS1','PTDSS1']],ptdss2:[null,['PSS2','PTDSS2']],pisd:[null,['PISD']],
  ept:[null,['EPT']],cds:['CDP-diacylglycerol synthase',['Phosphatidate cytidylyltransferase','CDP-DAG synthase']],
  pis:[null,['CDIPT']], tamm41:['CDP-diacylglycerol synthase',['TAMM41']],
  pgs1:[null,['PGS1']],ptpmt1:[null,['PTPMT1']],crls1:[null,['CRLS1']],
  spt:[null,['SPT']], kdsr:[null,['KDSR']], degs:[null,['DEGS1']], sgms:[null,['SMS','SGMS']],

  threonineDehydratase:[null,['L-Threonine deaminase']],serineDehydratase:[null,['L-Serine deaminase']],
  balaTransaminase:[null,['β-Alanine transaminase']],
  echVal:[null,['Enoyl-CoA hydratase']],echIle:[null,['Enoyl-CoA hydratase']],
  crotonylHydratase:[null,['Crotonase','Short-chain enoyl-CoA hydratase']],
  hydroxyC4DH:[null,['Short-chain 3-hydroxyacyl-CoA dehydrogenase']],
  asns:[null,['ASNS']], pah:[null,['PAH']],tat:[null,['TAT']],hpdd:[null,['HPPD','HPD']],
  hgd:[null,['Homogentisate oxidase','HGD']], mai:[null,['GSTZ1']],fah:[null,['FAH']],
  cbs:[null,['CBS']],cth:[null,['Cystathionase','CSE','CTH']],
  p5cs:['Pyrroline-5-carboxylate synthase',['P5CS','ALDH18A1'],'Reduction'],
  pycr:[null,['P5C reductase','PYCR']],
  agxt2:[null,['Alanine–glyoxylate aminotransferase 2','AGXT2']],
  msaDehydrogenase:['Malonate-semialdehyde dehydrogenase',['ALDH6A1']],
  mmsaHep:[null,['ALDH6A1','MMSDH']],
  ornTransaminase:['Ornithine aminotransferase',['OAT']],
  gsaDH:['Pyrroline-5-carboxylate dehydrogenase',['Glutamate semialdehyde dehydrogenase','P5CDH','ALDH4A1']],
  prolineDH:[null,['Proline oxidase','PRODH']],
  acadsbVal:[null,['ACAD8']],hibch:[null,['HIBCH']],hibadh:[null,['HIBADH']],
  ivd:[null,['IVD']], mccc:[null,['MCC']], auh:[null,['AUH']],
  acadsbIle:[null,['Short/branched-chain acyl-CoA dehydrogenase','ACADSB']],
  hsdIle:[null,['HSD17B10']],
  // T2 is shared by the terminal C₄ step, ketogenesis and isoleucine breakdown.
  satC4Thiolase:['Acetoacetyl-CoA thiolase',['Mitochondrial acetyl-CoA acetyltransferase','ACAT1','T2 thiolase','C₄ thiolase'],'C₄ · β-oxidation and ketogenesis'],
  thioIle:['Acetoacetyl-CoA thiolase',['2-Methylacetoacetyl-CoA thiolase','Mitochondrial acetoacetyl-CoA thiolase','ACAT1','T2 thiolase'],'Isoleucine breakdown'],
  aass1:['Lysine–α-ketoglutarate reductase',['Lysine–oxoglutarate reductase','LKR','LOR'],'AASS'],
  aass2:['Saccharopine dehydrogenase',['SDH'],'AASS'],
  aldh7a1:[null,['Antiquitin','ALDH7A1']], aadat:[null,['Kynurenine aminotransferase II','AADAT']],
  dhtkd1:[null,['DHTKD1']],gcdh:['Glutaryl-CoA dehydrogenase',['GCDH'],'Decarboxylating'],
  tdo2:[null,['Tryptophan oxygenase','TDO2']], afmid:[null,['Arylformamidase','AFMID']],
  kmo:[null,['KMO']], kynu:[null,['KYNU']],haao:[null,['HAAO']],acmsd:[null,['ACMSD']],
  qprt:[null,['QPRT']], nmnat:[null,['NMNAT']],nadsyn:[null,['NADSYN1']],
  histidineAmmoniaLyase:[null,['Histidase','HAL']], urocanase:['Urocanase',['Urocanate hydratase','UROC1']],
  imidazoloneHydrolase:[null,['AMDHD1']],
  ftcdTransfer:[null,['Formiminotransferase'],'FTCD'], ftcdCyclase:[null,['Formimino-THF cyclodeaminase'],'FTCD'],
  methenylCyclohydrolase:[null,['Methenyltetrahydrofolate cyclohydrolase'],'MTHFD1'],
  mthfr:[null,['MTHFR','5,10-Methylenetetrahydrofolate reductase']], mtr:[null,['MTR']],
  mat:[null,['S-Adenosylmethionine synthase','MAT']], ahcy:[null,['SAH hydrolase','AHCY']],
  nags:[null,['NAGS']],cdo:[null,['CDO1']],csad:[null,['CSAD']],
  qdpr:[null,['Dihydropteridine reductase','QDPR']],txnrd1:[null,['TrxR1','TXNRD1']],
  gsr:[null,['GR','GSR']],gpx1:[null,['GPx','GPX1']],

  complex1:['Complex I',['NADH:ubiquinone oxidoreductase','NADH dehydrogenase']],
  complex3:['Complex III',['Cytochrome bc₁ complex','Ubiquinol:cytochrome c oxidoreductase']],
  complex4:['Complex IV',['Cytochrome c oxidase','COX']],
  atpSynthase:['ATP synthase',['Complex V','F₀F₁-ATP synthase']],
  pic:[null,['PiC','SLC25A3']], ant:[null,['Adenine nucleotide translocase','ANT']],
  etfdh:['ETF–ubiquinone oxidoreductase',['Electron-transferring flavoprotein:ubiquinone oxidoreductase','ETF–Q oxidoreductase','ETFDH']],
  malkg:['Malate/α-ketoglutarate carrier',['2-Oxoglutarate carrier','OGC','SLC25A11']],
  aspartateCarrier:['Citrin',['Aspartate/glutamate carrier 2','AGC2','SLC25A13'],'Aspartate/glutamate exchange'],
  slc25a1:['Mitochondrial citrate carrier',['Citrate/malate carrier','CIC','SLC25A1'],'Citrate/malate exchange'],
  slc25a21:['Oxodicarboxylate carrier',['Oxoadipate/oxoglutarate carrier','SLC25A21']],
  me1:['Malic enzyme',['NADP⁺-dependent malic enzyme','ME1'],'NADP⁺-dependent'],
};

// A repeated enzyme has one title. Keep the substrate or specific chemical
// step in the adjacent context so both the route and Search remain usable.
for (const [id,substrate] of Object.entries({amp5nt:'AMP',gmp5nt:'GMP',ump5nt:'UMP',cmp5nt:'CMP',dtmp5nt:'dTMP'})) {
  names[id]=['5′-Nucleotidase',['5′-NT'],substrate];
}
for (const [id,product] of Object.entries({ndkGTP:'GTP',ndkUTP:'UTP',ndkCTP:'CTP',ndkTTP:'dTTP',
  kinase_dadp:'dATP',kinase_dgdp:'dGTP',kinase_dudp:'dUTP',kinase_dcdp:'dCTP'})) {
  names[id]=['Nucleoside diphosphate kinase',['NDP kinase','NDPK'],product];
}
for (const base of ['ADP','GDP','UDP','CDP']) {
  names['rnr_'+base.toLowerCase()]=['Ribonucleotide reductase',['RNR','Ribonucleoside diphosphate reductase'],base];
}
for (const [code,subject] of Object.entries({val:'Valine',leu:'Leucine',ile:'Isoleucine'})) {
  names['bckPort_'+code]=[null,[],subject+' derivative'];
  names['bckdh_'+code]=['Branched-chain α-keto acid dehydrogenase complex',['BCKDH','BCKDC'],subject+' derivative'];
}
names.kbBckdh=['Branched-chain α-keto acid dehydrogenase complex',['BCKDH','BCKDC'],'2-Oxobutyrate'];
for (const [code,subject] of Object.entries({cholate:'Cholic acid',cdca:'Chenodeoxycholic acid'})) {
  const step=(key,preferred,aliases,phase)=>names[code+key]=[preferred,aliases,[subject,phase].filter(Boolean).join(' · ')];
  step('r1',null,['AKR1D1']);
  step('r2',null,['AKR1C4']);
  step('activate',null,['Bile acid CoA synthetase','SLC27A5']);
  step('cyp27','Sterol 27-hydroxylase',['CYP27A1'],'Side-chain oxidation');
  for (const [aa,residue] of [['gly','Glycine'],['tau','Taurine']]) {
    step(aa,'Bile acid CoA:amino acid N-acyltransferase',['BAAT'],residue);
    step(aa+'Out','Bile salt export pump',['BSEP','ABCB11'],residue+' conjugate');
    step(aa+'Cyt',null,[]);
  }
  for (const key of ['mitoIn','mitoOut','peroxIn']) step(key,null,[]);
  // Each grouped step requires multiple enzymes, not synonyms of one enzyme.
  step('acox',null,[],'AMACR and ACOX2');
  step('shorten',null,[],'HSD17B4 and SCPx');
}
const acyl={
  '':['Palmitate','Palmitoyl'], oleoyl:['Oleate','Oleoyl'], linoleoyl:['Linoleate','Linoleoyl'],
  odd17:['Heptadecanoate','Heptadecanoyl'], odd15:['Pentadecanoate','Pentadecanoyl'],
};
for (const [prefix,[fatty,group]] of Object.entries(acyl)) {
  const key=step=>prefix?prefix+step:step.toLowerCase();
  names[prefix?prefix+'Activation':'acs']=['Long-chain acyl-CoA synthetase',['Long-chain fatty acid–CoA ligase','ACSL'],fatty];
  names[key('CPT1')]=['Carnitine palmitoyltransferase I',['CPT I','CPT1A'],group+'-CoA'];
  names[key('CPT2')]=['Carnitine palmitoyltransferase II',['CPT II','CPT2'],group+'carnitine'];
  names[key('CACT')]=['Carnitine/acylcarnitine translocase',['CACT','SLC25A20'],group+'carnitine'];
}
names.myristateActivation=['Long-chain acyl-CoA synthetase',['Long-chain fatty acid–CoA ligase','ACSL'],'Myristate'];
names.acetateActivation=['Acetyl-CoA synthetase',['Acetate–CoA ligase'],'Acetate'];
names.eciMono=['Enoyl-CoA isomerase',['Δ³,Δ²-Enoyl-CoA isomerase'],'Monounsaturated branch'];
names.eciPoly=['Enoyl-CoA isomerase',['Δ³,Δ²-Enoyl-CoA isomerase'],'Polyunsaturated branch'];
names.eciLin12=['Enoyl-CoA isomerase',['Δ³,Δ²-Enoyl-CoA isomerase'],'Linoleate · C₁₂'];
names.linC10DH=['Acyl-CoA dehydrogenase',['ACAD'],'Linoleate · C₁₀'];
const origins={lin:'Linoleate',ole:'Oleate',sat:'Saturated',odd:'Odd-chain'};
const oxidation={
  Dehydrogenase:['Acyl-CoA dehydrogenase',['ACAD']],
  Hydratase:['Enoyl-CoA hydratase',['Crotonase']],
  HydroxyDH:['L-3-Hydroxyacyl-CoA dehydrogenase',['3-Hydroxyacyl-CoA DH']],
  Thiolase:['3-Ketoacyl-CoA thiolase',['β-Ketoacyl-CoA thiolase']],
};
for (const phase of Object.keys(oxidation)) {
  names['beta'+(phase==='HydroxyDH'?'Hydroxy':phase)]=[...oxidation[phase],'Saturated · C₁₆'];
}

const synthesis={
  Ac:'Acetyl loading', Mal:'Malonyl loading', Prop:'Propionyl loading', TE:'C₁₆ release',
  OddRelease15:'C₁₅ release', OddRelease17:'C₁₇ release',
  Cond:'Condensation', KR:'Ketoacyl reduction', DH:'Dehydration', ER:'Enoyl reduction',
};
const chain=n=>'C'+n.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
function repeat(id) {
  const round=id.match(/^(sat|odd|ole|lin)C(\d+)(Dehydrogenase|Hydratase|HydroxyDH|Thiolase)$/);
  if (round) return [...oxidation[round[3]],origins[round[1]]+' · '+chain(round[2])];
  if (!id.startsWith('fas')) return;
  const key=id.slice(3);
  const step=key.match(/^(Odd)?(Cond|KR|DH|ER)(?:C(\d+))?$/);
  const detail=step?synthesis[step[2]]+' · '+chain(step[3] || (step[1]?'5':'4')):synthesis[key];
  if (detail) return ['Fatty acid synthase',['FAS','FASN'],detail];
}

// Keep the full register label available for lookups and for keyed links.
// The unprojected scientific model and its stable reaction IDs are unchanged.
export function nameHepatocyteReactions(reactions) {
  for (const [id,r] of Object.entries(reactions)) {
    const [preferred,aliases=[],context]=names[id] || repeat(id) || [];
    const [title,detail]=r.name.split(' · ');
    r.catalogName=r.name;
    r.name=preferred || title;
    r.nameAliases=aliases;
    r.stepDetail=context || (!preferred && detail ? detail[0].toUpperCase()+detail.slice(1) : undefined);
    r.catalogShort=r.short;
    r.short=r.name;
  }
}
