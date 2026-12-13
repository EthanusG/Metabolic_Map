import { additionalChemicals } from './chemistry.mjs';
import { profile, central, glycolysis, oxidativePPP, changeCore, place, roads, pathway, outline, region } from './network.mjs';

const mammalSource='S14 · Glycolysis; S16 · Citric acid cycle; S23 · Mammalian integration';
const cytosol='Cytosol', matrix='Mitochondrial matrix';
const shared='shared', cat='cat', ana='ana', transfer='transport';
const glycolysisTail={pgi:1,pfk:1,ald:1,tpi:1,gapdh:2,pgk:2,pgm:2,eno:2,pk:2};
const glucoseReturn={eno:-2,pgm:-2,pgk:-2,gapdh:-2,tpi:-1,ald:-1,fbpase:1,pgi:-1,g6pt:1,g6pc:1,erglc:1,glut:-1};
additionalChemicals.aconitate = {
  id:'aconitate', name:'cis-Aconitate', formula:'C6H3O6', charge:-3, color:'intermediate', aliases:'cis-aconitic acid',
};

function aconitaseSteps(view) {
  const citrate = view.geography.nodes['cit.m'];
  const isocitrate = view.geography.nodes['icit.m'];
  const angle = 247.5 * Math.PI / 180;
  const mid = [1690 + 285 * Math.cos(angle), 742 + 258 * Math.sin(angle)];
  place(view,{'aconitate.m':[...mid,-2,-27]});
  const arc = (from,to) => 'M '+from.join(' ')+' A 285 258 0 0 1 '+to.join(' ');
  const cofactor = { reverse:true, cofactors:['[4Fe–4S]'] };
  roads(view,[
    ['aco','Aconitase · citrate dehydration','m',shared,'cit.m','aconitate.m','cit:-1 aconitate:1 h2o:1',{
      ...cofactor,short:'Aconitase',d:arc([citrate.x,citrate.y],mid),
      description:'The first half-reaction of mitochondrial aconitase. The map shows cis-aconitate to expose the dehydration and rehydration mechanism.',
      aliases:'ACO2 aconitate hydratase',url:'https://www.rhea-db.org/rhea/10228',
    }],
    ['acoHydrate','Aconitase · cis-aconitate hydration','m',shared,'aconitate.m','icit.m','aconitate:-1 h2o:-1 icit:1',{
      ...cofactor,short:'Hydration',d:arc(mid,[isocitrate.x,isocitrate.y]),
      description:'Aconitase rehydrates cis-aconitate in the alternate orientation, yielding isocitrate.',
      aliases:'ACO2 aconitate hydratase',
    }],
  ],'S16 pp. 21–28 · Aconitase');
  view.routes.cycle = {...view.routes.cycle,steps:Object.fromEntries(
    Object.entries(view.routes.cycle.steps).flatMap(([id,n])=> id==='aco' ? [[id,n],['acoHydrate',n]] : [[id,n]]),
  )};
  delete view.geography.annotations.aco;
}


function mammal(id,name,selection=central,options={}) {
  const view=profile(id,name,mammalSource,{
    core:selection,extent:[-500,-320,2290,1520],...options,
  });
  outline(view,'cell-boundary','M -305 -242 C 380 -380 1650 -376 2090 -192 C 2290 -95 2270 624 2250 1095 C 2235 1360 2035 1435 1508 1440 C 1000 1480 -64 1480 -274 1311 C -405 1196 -388 828 -393 548 C -400 225 -423 -97 -305 -242 Z');
  if (['skeletal','heart','astrocyte','neuron'].includes(id)) {
    const entry=view.reactions.scs;
    const terms={...entry.terms,'adp.m':-1,'atp.m':1};
    delete terms['gdp.m'];
    delete terms['gtp.m'];
    changeCore(view,'scs',{terms,name:'Succinyl-CoA synthetase (ADP/ATP-linked)',ec:'6.2.1.5',
      aliases:'SCS ATP-forming SUCLA2',description:'This view uses the ADP-linked isoenzyme and shows ATP made by substrate-level phosphorylation.',
      url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5126846/'});
    delete view.geography.annotations.scs;
    view.routes.cycle={...view.routes.cycle,note:'Per acetyl-CoA with catalytic oxaloacetate. The ADP-linked isoenzyme produces ATP. Complex II reduces bound FAD once per turn.'};
  }
  if (view.reactions.aco) aconitaseSteps(view);
  if (id!=='liver') {
    changeCore(view,'gk',{name:'Hexokinase',short:'Hexokinase',ec:'2.7.1.1',aliases:'HK hexokinase',regulation:[]});
    changeCore(view,'pfk',{aliases:'PFK phosphofructokinase',regulation:[]});
    changeCore(view,'ald',{aliases:'aldolase',regulation:[]});
    changeCore(view,'pk',{aliases:'PK pyruvate kinase',regulation:[]});
  }
  return view;
}

function glucoseUptake(view,location='b') {
  const blood=location==='b';
  const source='S23 · Tissue glucose uptake and fuel integration';
  const transporter=view.id==='liver'?'GLUT2':view.id==='neuron'?'GLUT3':view.id==='astrocyte'?'GLUT1':'GLUT4';
  place(view,{['glc.'+location]:[view.id==='liver'?-1370:view.id.endsWith('adipocyte')?-674:-466,381,0,-28,'middle',true]});
  roads(view,[['glut',transporter+' glucose transport','pm',transfer,'glc.'+location,'glc.c',
    'glc.'+location+':-1 glc.c:1',{reverse:true,aliases:blood?'blood glucose':'extracellular glucose'}]],source);
}

function lactatePort(view,location='b') {
  place(view,{['lac.'+location]:[view.id==='liver'?-1360:-480,1175,0,33,'middle',true]});
  roads(view,[['mct','Lactate–proton cotransport','pm',transfer,'lac.c','lac.'+location,
    'lac.c:-1 h.c:-1 lac.'+location+':1 h.'+location+':1',
    {reverse:true,bend:view.id==='liver'?185:-30,detail:view.id==='liver',aliases:'MCT lactate membrane exchange'}]],'S14 p. 41; S20 p. 20; S23 · Fuel integration');
}

function glycogen(view) {
  place(view,{
    'g1p.c':[147,35,0,-23,'middle',true],
    'udpglc.c':[95,-180,0,-23],
    'glycogen.c':[-224,-76,0,-26,'middle',true,'Glycogen'],
  });
  roads(view,[
    ['pgmut','Phosphoglucomutase', 'c',shared,'g6p.c','g1p.c','g6p:-1 g1p:1',{reverse:true,bend:35}],
    ['ugp','UDP-glucose pyrophosphorylase','c',ana,'g1p.c','udpglc.c','g1p:-1 utp:-1 udpglc:1 ppi:1'],
    ['gys','Glycogen synthase','c',ana,'udpglc.c','glycogen.c','udpglc:-1 udp:1 glycogen:1',
      {description:'Tracks addition of one glucosyl residue to an existing α(1→4) chain. Glycogenin supplies a primer and branching enzyme creates α(1→6) sites.',
        regulation:[{regulator:'Insulin',effect:'Activation',mechanism:'Dephosphorylation',description:'Insulin promotes glycogen synthesis through phosphatase activity and regulation of glycogen synthase kinase.'}]}],
    ['pyg','Glycogen phosphorylase','c',cat,'glycogen.c','g1p.c','glycogen:-1 pi:-1 g1p:1',{bend:45,description:'Phosphorolysis of an α(1→4) bond at a nonreducing end. Debranching exposes further residues.'}],
    ['gde','Glycogen α(1→6) glucosidase','c',cat,'glycogen.c','glc.c','glycogen:-1 glc:1',{bend:65,description:'Hydrolyzes the final α(1→6)-linked residue after transferase activity. Free glucose is released.'}],
  ],'S14 pp. 48–50, 74–79; S20 pp. 34–52');
  pathway(view,'glycogenBreakdown','Glycogen breakdown','glycogen.c','g6p.c',{pyg:1,pgmut:-1},{tone:cat,landmark:[-360,94]});
  pathway(view,'glycogenSynthesis','Glycogen synthesis','g6p.c','glycogen.c',{pgmut:1,ugp:1,gys:1},{tone:ana});
}

function propionyl(view) {
  place(view,{
    'prcoa.m':[2730,1735,0,-28], 'dmmcoa.m':[2840,1485,0,-26],
    'lmmcoa.m':[2620,1230,0,-26],
  });
  roads(view,[
    ['pcc','Propionyl-CoA carboxylase','m',ana,'prcoa.m','dmmcoa.m','prcoa:-1 hco3:-1 atp:-1 dmmcoa:1 adp:1 pi:1',
      {cofactors:['Biotin']}],
    ['mcee','Methylmalonyl-CoA epimerase','m',shared,'dmmcoa.m','lmmcoa.m','dmmcoa:-1 lmmcoa:1',{reverse:true}],
    ['mcm','Methylmalonyl-CoA mutase','m',shared,'lmmcoa.m','succoa.m','lmmcoa:-1 succoa:1',{reverse:true,bend:40,cofactors:['Adenosylcobalamin (vitamin B₁₂)']}],
  ],'S17 pp. 36–39; S18 pp. 37–48');
  pathway(view,'propionate','Propionyl-CoA to succinyl-CoA','prcoa.m','succoa.m',{pcc:1,mcee:1,mcm:1},{region:matrix,tone:ana});
}

function pentoseReturns(view) {
  place(view,{
    'x5p.c':[1060,-54,0,-22], 's7p.c':[832,-290,0,-22], 'e4p.c':[597,-458,0,-22],
  });
  roads(view,[
    ['rpe','Ribulose-phosphate 3-epimerase','c',shared,'ru5p.c','x5p.c','ru5p:-1 x5p:1',{reverse:true}],
    ['tkt1','Transketolase · first transfer','c',shared,'r5p.c','s7p.c','r5p:-1 x5p:-1 s7p:1 gap:1',
      {reverse:true,bend:40,cofactors:['TPP'],pairs:[['r5p.c','s7p.c'],['x5p.c','gap.c']]}],
    ['taldo','Transaldolase','c',shared,'s7p.c','e4p.c','s7p:-1 gap:-1 e4p:1 f6p:1',{reverse:true,bend:-54,pairs:[['s7p.c','e4p.c'],['gap.c','f6p.c']]}],
    ['tkt2','Transketolase · second transfer','c',shared,'e4p.c','f6p.c','e4p:-1 x5p:-1 gap:1 f6p:1',
      {reverse:true,bend:30,cofactors:['TPP'],pairs:[['e4p.c','f6p.c'],['x5p.c','gap.c']]}],
  ],'S14 pp. 51–56');
  pathway(view,'pentoseReturn','Nonoxidative pentose phosphate','ru5p.c','f6p.c',{rpi:1,rpe:2,tkt1:1,taldo:1,tkt2:1},{
    landmark:[775,-585,'NONOXIDATIVE PENTOSE RETURN'],
    note:'A ribose phosphate and two xylulose phosphates rearrange to two fructose phosphates and one glyceraldehyde phosphate.',
  });
}

function hexoses(view) {
  place(view,{
    'fructose.c':[-1140,-460,0,-25,'middle',true],
    'f1p.c':[-880,-463,0,-25],
    'glyceraldehyde.c':[-660,-340,0,-25],
    'galactose.c':[-1160,-150,0,-25,'middle',true],
    'gal1p.c':[-870,-125,0,-25],
    'udpgal.c':[-575,-150,0,-25],
  });
  roads(view,[
    ['khk','Ketohexokinase','c',cat,'fructose.c','f1p.c','fructose:-1 atp:-1 f1p:1 adp:1'],
    ['aldoB','Aldolase B','c',cat,'f1p.c','glyceraldehyde.c','f1p:-1 glyceraldehyde:1 dhap:1',{bend:24}],
    ['triokinase','Triokinase','c',cat,'glyceraldehyde.c','gap.c','glyceraldehyde:-1 atp:-1 gap:1 adp:1',{bend:-70,detail:true}],
    ['galk','Galactokinase','c',cat,'galactose.c','gal1p.c','galactose:-1 atp:-1 gal1p:1 adp:1'],
    ['galt','Galactose-1-phosphate uridylyltransferase','c',shared,'gal1p.c','udpgal.c','gal1p:-1 udpglc:-1 udpgal:1 g1p:1',
      {short:'Galactose-P uridylyltransferase',pairs:[['gal1p.c','udpgal.c'],['udpglc.c','g1p.c']]}],
    ['gale','UDP-galactose 4-epimerase','c',shared,'udpgal.c','udpglc.c','udpgal:-1 udpglc:1',{reverse:true,bend:-30}],
  ],'S14 pp. 44–47; S20 pp. 34–38');
  pathway(view,'fructose','Fructose entry','fructose.c','gap.c',{khk:1,aldoB:1,triokinase:1,tpi:1},{tone:cat});
  pathway(view,'galactose','Galactose entry','galactose.c','g6p.c',{galk:1,galt:1,gale:1,pgmut:-1},{tone:cat});
}

function liverGluconeogenesis(view) {
  outline(view,'er','M -1050 515 C -913 448 -602 438 -445 501 C -340 546 -335 705 -388 820 C -455 968 -594 1098 -629 1240 C -661 1374 -525 1449 -493 1582 C -476 1656 -551 1785 -695 1796 C -869 1816 -1005 1738 -1042 1640 C -1100 1485 -1044 1349 -1000 1226 C -952 1095 -961 956 -1072 827 C -1139 750 -1152 576 -1050 515 Z');
  region(view,'er',[-1100,450,-340,1690],'ER LUMEN',-810,850,'region er-region');
  place(view,{
    'g6p.er':[-642,632,0,31],
    'glc.er':[-943,633,0,-31],
    'pep.m':[1240,1452,0,-26],
    'pep.i':[1110,1455,0,28],
    'mal.c':[886,1435,0,-27],
    'mal.i':[1010,1515,0,25],
    'akg.i':[1138,1585,0,25],
    'oaa.c':[592,1425,0,-27],
  });
  roads(view,[
    ['g6pt','Glucose-6-phosphate / phosphate exchanger','er',transfer,'g6p.c','g6p.er',
      'g6p.c:-1 pi.er:-1 g6p.er:1 pi.c:1',{reverse:true,bend:-80,short:'G6P / phosphate exchange',url:'https://www.nature.com/articles/s41467-025-66386-4'}],
    ['g6pc','Glucose-6-phosphatase','er',ana,'g6p.er','glc.er','g6p:-1 glc:1 pi:1'],
    ['erglc','Glucose exit from ER','er',transfer,'glc.er','glc.c','glc.er:-1 glc.c:1',
      {bend:-55,description:'Glucose released into the ER lumen reaches the cytosol. The transport step is represented at the compartment level.'}],
    ['pckm','Mitochondrial phosphoenolpyruvate carboxykinase','m',ana,'oaa.m','pep.m','oaa:-1 gtp:-1 pep:1 gdp:1 co2:1',{short:'Mitochondrial PEPCK',bend:30}],
    ['pepi','Phosphoenolpyruvate efflux','q',transfer,'pep.m','pep.i','pep.m:-1 pep.i:1',{description:'Mitochondrial PEP exit is represented as a physiological transfer in the lactate-supported gluconeogenic route.'}],
    ['pepo','Outer membrane PEP passage','i',transfer,'pep.i','pep.c','pep.i:-1 pep.c:1',{bend:-42}],
    ['malkg','Malate / 2-oxoglutarate exchange','q',transfer,'mal.m','mal.i',
      'mal.m:-1 akg.i:-1 mal.i:1 akg.m:1',{reverse:true,bend:40,short:'Malate / α-KG exchange'}],
    ['malo','Outer membrane malate passage','i',transfer,'mal.i','mal.c','mal.i:-1 mal.c:1',{reverse:true}],
    ['mdhc','Cytosolic malate dehydrogenase','c',shared,'mal.c','oaa.c','mal:-1 nad:-1 oaa:1 nadh:1',{reverse:true}],
    ['pckc','Cytosolic phosphoenolpyruvate carboxykinase','c',ana,'oaa.c','pep.c','oaa:-1 gtp:-1 pep:1 gdp:1 co2:1',{short:'Cytosolic PEPCK',bend:-35}],
  ],'S20 pp. 6–21 · Gluconeogenesis and Cori cycle');
  pathway(view,'cori','Cori cycle · Liver','lac.b','glc.b',
    {mct:-2,ldh:-2,vdac:2,mpc:2,pc:2,pckm:2,pepi:2,pepo:2,...glucoseReturn},{
      tone:ana,region:'Blood → cytosol → mitochondrion → ER → blood',
      note:'The liver imports lactate and returns glucose to the blood. In skeletal muscle the complementary leg uses that glucose and exports lactate.',
    });
  pathway(view,'gluconeogenesis','Gluconeogenesis','lac.c','glc.c',
    {ldh:-2,vdac:2,mpc:2,pc:2,pckm:2,pepi:2,pepo:2,...Object.fromEntries(Object.entries(glucoseReturn).filter(([id])=>id!=='glut'))},
    {tone:ana,region:'Cytosol, mitochondrion and ER',landmark:[-565,1120]});
}

function nitrogen(view) {
  place(view,{
    'ala.b':[-1340,1480,0,27,'middle',true],
    'glu.m':[2240,615,0,25], 'ammonium.m':[2475,970,0,-25],
    'cp.m':[2670,1118,0,-26], 'orn.m':[2680,1400,0,27], 'citrulline.m':[2930,1240,0,-26],
    'citrulline.c':[3220,1228,0,-28], 'orn.c':[3200,1740,0,27],
    'argininosuc.c':[3690,1165,0,-29,'middle',true,'Argininosuccinate'],
    'arg.c':[3990,1447,0,-28,'middle',true], 'urea.c':[4300,1495,0,-23,'middle',true],
    'urea.b':[4540,1495,0,-23,'middle',true], 'asp.c':[3270,921,0,-28],
    'fum.c':[3700,850,0,-24], 'gln.c':[731,1615,0,27,'middle',true],
    'gln.m':[2250,870,0,-25], 'asp.m':[2420,814,0,-25],
  });
  roads(view,[
    ['alaPort','Neutral amino acid transport','pm',transfer,'ala.b','ala.c','ala.b:-1 ala.c:1',
      {reverse:true,bend:-85,detail:true,description:'Net alanine access from the blood. Individual carrier-dependent ion terms vary with the transporter.'}],
    ['gs','Glutamine synthetase','c',ana,'glu.c','gln.c','glu:-1 ammonium:-1 atp:-1 gln:1 adp:1 pi:1',{bend:30}],
    ['gls','Glutaminase','m',cat,'gln.m','glu.m','gln:-1 glu:1 ammonium:1'],
    ['gdh','Glutamate dehydrogenase','m',shared,'glu.m','akg.m','glu:-1 nad:-1 akg:1 ammonium:1 nadh:1',
      {reverse:true,bend:-58}],
    ['astm','Mitochondrial aspartate aminotransferase','m',shared,'glu.m','asp.m','glu:-1 oaa:-1 akg:1 asp:1',
      {reverse:true,cofactors:['PLP'],short:'Mitochondrial AST',pairs:[['oaa.m','asp.m'],['glu.m','akg.m']]}],
    ['astc','Cytosolic aspartate aminotransferase','c',shared,'asp.c','oaa.c','asp:-1 akg:-1 oaa:1 glu:1',
      {reverse:true,bend:80,detail:true,cofactors:['PLP'],short:'Cytosolic AST',pairs:[['asp.c','oaa.c'],['akg.c','glu.c']]}],
    ['cps1','Carbamoyl phosphate synthetase I','m',ana,'ammonium.m','cp.m','ammonium:-1 hco3:-1 atp:-2 cp:1 adp:2 pi:1',
      {short:'CPS1',regulation:[{regulator:'N-Acetylglutamate',effect:'Activation',mechanism:'Allosteric',description:'N-Acetylglutamate activates the hepatic mitochondrial CPS1 step.'}]}],
    ['otc','Ornithine transcarbamylase','m',ana,'orn.m','citrulline.m','orn:-1 cp:-1 citrulline:1 pi:1',
      {junction:[2780,1230],ins:['cp.m'],pairs:[['orn.m','citrulline.m'],['cp.m','citrulline.m']]}],
    ['ornCarrier','Ornithine / citrulline exchange','q',transfer,'citrulline.m','citrulline.c',
      'citrulline.m:-1 orn.c:-1 citrulline.c:1 orn.m:1',{short:'ORNT1 exchange',parallel:[['orn.c','orn.m',-59]],pairs:[['citrulline.m','citrulline.c'],['orn.c','orn.m']]}],
    ['ass1','Argininosuccinate synthetase','c',ana,'citrulline.c','argininosuc.c','citrulline:-1 asp:-1 atp:-1 argininosuc:1 amp:1 ppi:1',
      {junction:[3450,1185],ins:['asp.c']}],
    ['asl','Argininosuccinate lyase','c',cat,'argininosuc.c','arg.c','argininosuc:-1 arg:1 fum:1',
      {junction:[3845,1275],outs:['fum.c']}],
    ['arg1','Arginase','c',cat,'arg.c','orn.c','arg:-1 orn:1 urea:1',
      {junction:[3925,1655],outs:['urea.c'],bend:-35}],
    ['ureaPort','Urea export','pm',transfer,'urea.c','urea.b','urea.c:-1 urea.b:1'],
    ['fumc','Cytosolic fumarase','c',shared,'fum.c','mal.c','fum:-1 mal:1',{reverse:true,bend:95,detail:true}],
  ],'S18 pp. 5–31 · Nitrogen collection and the urea cycle');
  pathway(view,'urea','Urea cycle','ammonium.m','urea.c',{
    cps1:1,otc:1,ornCarrier:1,ass1:1,asl:1,arg1:1,
  },{cycle:true,landmark:[3610,1515,'UREA CYCLE'],region:'Mitochondrion and cytosol',note:'Consumes one aspartate and ammonia per urea, regenerates ornithine and releases fumarate. Co-substrate ornithine is required to initiate the cycle.'});
  pathway(view,'glucoseAlanine','Glucose–alanine cycle · Liver','ala.b','glc.b',
    {alaPort:2,alt:-2,vdac:2,mpc:2,pc:2,pckm:2,pepi:2,pepo:2,...glucoseReturn},{
      tone:ana,region:'Blood, cytosol and mitochondrion',
      note:'Alanine transfers its amino group to glutamate. The hepatic nitrogen network handles the nitrogen, and the carbon skeleton can return to blood as glucose.',
    });
}

export function liverProfile() {
  const view=mammal('liver','Human hepatocyte',[...central,...oxidativePPP,'pc','fbpase'],{extent:[-1420,-1130,4750,2520]});
  view.geography.contours[0].d='M -1190 -880 C -950 -1040 2850 -1140 4140 -940 C 4565 -862 4560 -423 4560 160 C 4570 723 4456 975 4450 1504 C 4480 2140 4235 2390 3665 2430 C 2195 2514 760 2450 -348 2365 C -886 2340 -1230 2130 -1256 1670 C -1270 1250 -1210 903 -1250 553 C -1308 151 -1360 -698 -1190 -880 Z';
  glucoseUptake(view);
  lactatePort(view);
  glycogen(view);
  pentoseReturns(view);
  hexoses(view);
  liverGluconeogenesis(view);
  nitrogen(view);
  propionyl(view);
  return view;
}

function makeMuscle() {
  const view=mammal('skeletal','Human skeletal myocyte',undefined,{extent:[-540,-474,2410,1810]});
  glucoseUptake(view);
  lactatePort(view);
  glycogen(view);
  place(view,{
    'ala.b':[-322,1420,0,27,'middle',true], 'creatine.c':[263,782,0,-24],
    'pcreatine.c':[250,1005,0,28,'middle',true], 'atp.c':[8,907,0,-24,'middle',true],
    'val.m':[1690,1360,0,27], 'leu.m':[1898,1370,0,27], 'ile.m':[2094,1300,0,27],
  });
  roads(view,[
    ['ck','Creatine kinase','c',shared,'pcreatine.c','atp.c','pcreatine:-1 adp:-1 creatine:1 atp:1',
      {reverse:true,junction:[166,916],outs:['creatine.c'],pairs:[['adp.c','atp.c'],['pcreatine.c','creatine.c'],['pcreatine.c','atp.c']]}],
    ['alanineOut','Neutral amino acid transport','pm',transfer,'ala.c','ala.b','ala.c:-1 ala.b:1',{bend:38,description:'Alanine delivered to blood can carry carbon and nitrogen to liver.'}],
  ],'S18 pp. 18–19; S23 pp. 24–28');
  for (const id of ['val.m','leu.m','ile.m']) delete view.geography.nodes[id];
  pathway(view,'cori','Cori cycle · Skeletal muscle','glc.b','lac.b',
    {glut:1,gk:1,...glycolysisTail,ldh:2,mct:2},
    {tone:cat,region:'Blood-facing membrane and cytosol',note:'Muscle releases lactate to blood. Hepatic gluconeogenesis can return glucose via the liver map.'});
  pathway(view,'glucoseAlanine','Glucose–alanine cycle · Skeletal muscle','glc.b','ala.b',
    {glut:1,gk:1,...glycolysisTail,alt:2,alanineOut:2},
    {tone:cat,region:'Blood-facing membrane and cytosol',note:'Alanine carries amino nitrogen and carbon to the liver, where transamination supplies pyruvate.'});
  pathway(view,'phosphocreatine','Phosphocreatine buffering','pcreatine.c','atp.c',{ck:1},{tone:shared,region:cytosol});
  return view;
}

function makeBrain(id,name) {
  const view=mammal(id,name,undefined,{extent:[-590,-380,2345,1820]});
  glucoseUptake(view,'e');
  lactatePort(view,'e');
  const astro=id==='astrocyte';
  place(view,{
    'glu.e':[-455,1033,0,-26], 'gln.e':[-415,803,0,-26],
    'gln.c':[370,1015,0,-26,'middle',true],
  });
  roads(view,astro?[
    ['eaat','Plasma membrane glutamate uptake','pm',transfer,'glu.e','glu.c','glu.e:-1 glu.c:1',
      {short:'EAAT · glutamate uptake',bend:-90,description:'Couples glutamate uptake to the sodium and potassium gradients at the astrocyte surface. The step is drawn as the net transfer, without resolving each coupling ion.'}],
    ['gs','Glutamine synthetase','c',ana,'glu.c','gln.c','glu:-1 ammonium:-1 atp:-1 gln:1 adp:1 pi:1',{bend:32}],
    ['glnPort','Glutamine export','pm',transfer,'gln.c','gln.e','gln.c:-1 gln.e:1',{bend:26}],
  ]:[
    ['glnPort','Glutamine uptake','pm',transfer,'gln.e','gln.c','gln.e:-1 gln.c:1',{bend:26}],
    ['gls','Glutaminase','c',cat,'gln.c','glu.c','gln:-1 glu:1 ammonium:1',
      {short:'Glutaminase · net cellular leg',description:'Neuronal phosphate-activated glutaminase is mitochondrial. This cytosolic connection denotes the net supply to the cytosolic glutamate pool across intracellular transport.',uncertain:true}],
    ['gluRelease','Glutamate release to synaptic space','pm',transfer,'glu.c','glu.e','glu.c:-1 glu.e:1',
      {bend:-90,description:'Net regulated release from the neuronal glutamate pool through vesicular loading and exocytosis.',uncertain:true}],
  ],'S23 pp. 29–31; human brain ¹³C tracing https://pubmed.ncbi.nlm.nih.gov/11880482/');
  if (astro) glycogen(view);
  pathway(view,'glutamineCycle','Glutamate–glutamine cycle · '+(astro?'Astrocyte':'Neuron'),
    astro?'glu.e':'gln.e',astro?'gln.e':'glu.e',astro?{eaat:1,gs:1,glnPort:1}:{glnPort:1,gls:1,gluRelease:1},{
      tone:shared,summary:astro,region:'Intracellular and synaptic pools',
      note:astro?'Astrocytes clear glutamate and supply glutamine. Neurons take up glutamine and replenish glutamate.':'Neurons take up glutamine and replenish neurotransmitter glutamate. Astrocytes clear glutamate and return glutamine.',
    });
  return view;
}

export function mammalianTissues() {
  const heart=mammal('heart','Human cardiomyocyte',undefined,{extent:[-540,-400,2600,2200]});
  glucoseUptake(heart);
  lactatePort(heart);
  glycogen(heart);
  const white=mammal('white-adipocyte','Human white adipocyte',[...central,...oxidativePPP],{extent:[-750,-430,2500,2450]});
  const brown=mammal('brown-adipocyte','Human brown adipocyte',[...central,...oxidativePPP],{extent:[-750,-450,2520,2470]});
  for (const view of [white,brown]) {
    view.geography.contours[0].d='M -330 -270 C 310 -403 1610 -352 2060 -209 C 2350 -97 2350 573 2330 994 C 2300 1395 2480 2165 2200 2340 C 1950 2496 270 2350 -360 2280 C -620 2252 -660 1770 -632 1270 C -601 708 -790 -184 -330 -270 Z';
    glucoseUptake(view);
  }
  return [makeMuscle(),heart,makeBrain('astrocyte','Human astrocyte'),makeBrain('neuron','Human neuron'),white,brown];
}
