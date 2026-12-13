import { additionalChemicals, coreReactions } from './chemistry.mjs';
import { profile, place, roads, edge, pathway, outline, region, smoothCorridor } from './network.mjs';
import { betaOxidation } from './lipid-network.mjs';
const [cat,ana,sh,tr]=['cat','ana','shared','transport'];
const source='S19 Photophosphorylation; S20 pp. 54–102 · Photosynthetic carbon assimilation';
additionalChemicals.maltose = {id:'maltose',name:'Maltose',formula:'C12H22O11',charge:0,color:'sugar',aliases:''};

for (const [id,name,charge] of [
  ['pcOx','Plastocyanin (oxidized)',0],['pcRed','Plastocyanin (reduced)',-1],
  ['fdOx','Ferredoxin (oxidized)',0],['fdRed','Ferredoxin (reduced)',-1],
]) additionalChemicals[id]={id,name,formula:'',charge,color:'intermediate',unit:true,aliases:''};

function leaf(id,name) {
  const view=profile(id,name,source,{extent:[-540,-420,3010,2100],respiratoryCredit:false,transitChemicals:['co2','hco3']});
  outline(view,'cell-boundary','M -285 -285 C 360 -430 1370 -350 2290 -261 C 2690 -220 2698 455 2690 942 C 2683 1490 2595 1950 2190 2000 C 1560 2075 485 1980 -67 1964 C -310 1954 -389 1650 -397 1200 C -399 757 -491 -170 -285 -285 Z');
  region(view,'c',[-325,-240,2600,1940],'CYTOSOL',-163,23);
  outline(view,'chloroplast','M 1028 177 C 1215 -10 1540 -31 2005 28 C 2395 83 2485 234 2425 562 C 2356 829 2510 983 2348 1224 C 2165 1496 1580 1472 1170 1365 C 903 1290 820 1130 764 901 C 703 671 851 346 1028 177 Z');
  region(view,'p',[736,-55,2460,1455],'CHLOROPLAST STROMA',1590,72,'region stroma-region');
  outline(view,'thylakoid','M 815 906 C 972 822 1235 864 1330 1002 C 1422 1145 1332 1283 1205 1317 C 1010 1370 911 1303 828 1190 C 752 1087 733 978 815 906 Z');
  region(view,'l',[740,850,1360,1338],'THYLAKOID',1050,1120,'region stroma-region');
  return view;
}

function light(view,linear) {
  place(view,{
    'quinone.t':[1043,863,0,-24], 'quinol.t':[827,965,-15,31,'end'],
    'pcOx.l':[920,1140,0,25], 'pcRed.l':[1095,1230,0,29],
    'fdOx.p':[1418,1150,0,34], 'fdRed.p':[1426,973,0,-26],
    'adp.p':[1700,1260,0,27], 'atp.p':[1930,1260,0,27,'middle',true],
    'nadp.p':[1620,1010,0,-25], 'nadph.p':[1710,1140,0,32,'middle',true],
  });
  const rows=[
    ['b6f','Cytochrome b₆f · Q cycle','t',sh,'quinol.t','pcRed.l',
      'quinol.t:-1 pcOx.l:-2 h.p:-2 quinone.t:1 pcRed.l:2 h.l:4',
      {short:'Cytochrome b₆f',solvent:false,pairs:[['quinol.t','quinone.t'],['pcOx.l','pcRed.l']]}],
    ['psi','Photosystem I','t',sh,'pcRed.l','fdRed.p','pcRed.l:-1 fdOx.p:-1 photon.p:-1 pcOx.l:1 fdRed.p:1',
      {short:'PSI',solvent:false,pairs:[['pcRed.l','fdRed.p'],['fdOx.p','fdRed.p']]}],
    ['cyclicPq','Ferredoxin-dependent cyclic electron transfer','p',sh,'fdRed.p','quinol.t',
      'fdRed.p:-2 quinone.t:-1 h.p:-2 fdOx.p:2 quinol.t:1',
      {short:'Cyclic return to PQ',bend:65,pairs:[['fdRed.p','quinol.t'],['quinone.t','quinol.t']]}],
    ['atpPlant','Chloroplast ATP synthase','t',ana,'adp.p','atp.p',
      'adp.p:-3 pi.p:-3 h.l:-14 atp.p:3 h2o.p:3 h.p:11',{short:'ATP synthase',solvent:false,description:'The chloroplast c₁₄ ring couples 14 translocated protons to three ATP at the rotor. Protons used chemically for condensation are tracked separately.'}],
  ];
  if (linear) rows.unshift(
    ['psii','Photosystem II and oxygen-evolving complex','t',sh,'quinone.t','quinol.t',
      'quinone.t:-2 h2o.l:-2 h.p:-4 photon.p:-4 quinol.t:2 o2.l:1 h.l:4',{short:'PSII · water oxidation',solvent:false}],
    ['fnr','Ferredoxin–NADP⁺ reductase','p',ana,'nadp.p','nadph.p',
      'nadp:-1 fdRed:-2 fdOx:2 nadph:1',{short:'FNR',pairs:[['nadp.p','nadph.p'],['fdRed.p','nadph.p']]}],
  );
  roads(view,rows,'S19 Photophosphorylation pp. 34–53 · Linear and cyclic electron flow');
  if (linear) pathway(view,'lightLinear','Linear photosynthetic electron flow','quinone.t','nadph.p',
    {psii:1,b6f:2,psi:4,fnr:2},{region:'Thylakoid membrane and stroma',landmark:[1610,1370,'LINEAR ELECTRON FLOW'],
      note:'Water supplies electrons to NADPH. Oxygen evolves and the proton gradient powers ATP synthase.'});
  pathway(view,'lightCyclic','Cyclic photosynthetic electron flow','fdRed.p','h.l',
    {cyclicPq:1,b6f:1,psi:2},{region:'Thylakoid membrane and stroma',cycle:true,landmark:linear?undefined:[1110,1450,'CYCLIC ELECTRON FLOW'],
      note:'Electrons return to plastoquinone after photosystem I. The cycle contributes to the proton gradient.'});
}

function calvin(view) {
  place(view,{
    'co2.p':[1290,312,0,-27,'middle',true], 'rubp.p':[1640,220,0,-29,'middle',true],
    'pg3.p':[1965,290,0,-25,'middle',true], 'bpg.p':[2170,460,0,-25],
    'gap.p':[2190,685,0,27,'middle',true], 'dhap.p':[2035,842,0,25],
    'fbp.p':[1788,815,0,-26], 'f6p.p':[1480,792,0,-27],
    'e4p.p':[1300,670,0,-22], 'sbp.p':[1200,535,0,-28],
    's7p.p':[1320,458,0,-26], 'x5p.p':[1430,356,0,-27],
    'r5p.p':[1530,585,0,27], 'ru5p.p':[1565,355,0,-30],
    'g6p.p':[1830,992,0,25], 'g1p.p':[2035,1030,0,-25],
    'adpglc.p':[2108,1212,0,25], 'starch.p':[2290,1090,0,-27,'middle',true,'Starch'],
    'gap.c':[2560,770,0,-23], 'dhap.c':[2590,1060,0,-24],
    'fbp.c':[2640,1350,0,-24], 'f6p.c':[2420,1600,0,-28],
    'g6p.c':[2180,1746,0,-23], 'g1p.c':[1925,1800,0,-27], 'udpglc.c':[1660,1740,0,-25],
    'sucrose6p.c':[2095,1895,0,28], 'sucrose.c':[2380,1830,0,27,'middle',true],
  });
  roads(view,[
    ['rubisco','Rubisco carboxylation','p',ana,'rubp.p','pg3.p','rubp:-1 co2:-1 pg3:2',
      {bend:-18,junction:[1820,245],ins:['co2.p'],description:'One ribulose 1,5-bisphosphate and one CO₂ form two 3-phosphoglycerates.',cofactors:['Mg²⁺'],pairs:[['co2.p','pg3.p'],['rubp.p','pg3.p']]}],
    ['pgkPlant','Chloroplast phosphoglycerate kinase','p',ana,'pg3.p','bpg.p','pg3:-1 atp:-1 bpg:1 adp:1',{short:'Phosphoglycerate kinase',bend:-35}],
    ['gapdhPlant','NADP-dependent GAP dehydrogenase','p',ana,'bpg.p','gap.p','bpg:-1 nadph:-1 gap:1 nadp:1 pi:1',{short:'NADP–GAP dehydrogenase',bend:-35}],
    ['tpiPlant','Triose-phosphate isomerase','p',sh,'gap.p','dhap.p','gap:-1 dhap:1',{reverse:true,bend:-25}],
    ['aldF','Chloroplast fructose-bisphosphate aldolase','p',ana,'dhap.p','fbp.p','dhap:-1 gap:-1 fbp:1',{short:'Aldolase · hexose',bend:-24}],
    ['fbpPlant','Chloroplast fructose-bisphosphatase','p',ana,'fbp.p','f6p.p','fbp:-1 f6p:1 pi:1',{short:'FBPase',bend:-25}],
    ['tkPlant1','Chloroplast transketolase · hexose branch','p',ana,'f6p.p','e4p.p','f6p:-1 gap:-1 e4p:1 x5p:1',
      {short:'Transketolase · F6P',pairs:[['f6p.p','e4p.p'],['gap.p','x5p.p'],['f6p.p','x5p.p']]}],
    ['aldS','Chloroplast sedoheptulose-bisphosphate aldolase','p',ana,'e4p.p','sbp.p','e4p:-1 dhap:-1 sbp:1',{short:'Aldolase · sedoheptulose'}],
    ['sbpPlant','Sedoheptulose-bisphosphatase','p',ana,'sbp.p','s7p.p','sbp:-1 s7p:1 pi:1',{short:'SBPase'}],
    ['tkPlant2','Chloroplast transketolase · sedoheptulose branch','p',ana,'s7p.p','r5p.p','s7p:-1 gap:-1 r5p:1 x5p:1',
      {short:'Transketolase · S7P',pairs:[['s7p.p','r5p.p'],['s7p.p','x5p.p'],['gap.p','x5p.p']]}],
    ['rpiPlant','Chloroplast ribose-phosphate isomerase','p',sh,'r5p.p','ru5p.p','r5p:-1 ru5p:1',{reverse:true,short:'Ribose-P isomerase'}],
    ['rpePlant','Chloroplast ribulose-phosphate epimerase','p',sh,'x5p.p','ru5p.p','x5p:-1 ru5p:1',{reverse:true,short:'Ribulose-P epimerase'}],
    ['prk','Phosphoribulokinase','p',ana,'ru5p.p','rubp.p','ru5p:-1 atp:-1 rubp:1 adp:1'],
    ['pgiPlant','Chloroplast phosphoglucose isomerase','p',sh,'f6p.p','g6p.p','f6p:-1 g6p:1',{short:'Phosphoglucose isomerase',reverse:true,bend:50}],
    ['pgmPlant','Chloroplast phosphoglucomutase','p',sh,'g6p.p','g1p.p','g6p:-1 g1p:1',{short:'Phosphoglucomutase',reverse:true}],
    ['agpase','ADP-glucose pyrophosphorylase','p',ana,'g1p.p','adpglc.p','g1p:-1 atp:-1 adpglc:1 ppi:1',{short:'AGPase'}],
    ['starchSynth','Starch synthase','p',ana,'adpglc.p','starch.p','adpglc:-1 starch:1 adp:1'],
    ['starchMobil','Starch phosphorylase','p',cat,'starch.p','g1p.p','starch:-1 pi:-1 g1p:1',{bend:-50}],
    ['tpt','Triose-phosphate / phosphate translocator','p',tr,'gap.p','gap.c',
      'gap.p:-1 pi.c:-1 gap.c:1 pi.p:1',{reverse:true,short:'Triose-P / phosphate exchange'}],
    ['tpiC','Cytosolic triose phosphate isomerase','c',sh,'gap.c','dhap.c','gap:-1 dhap:1',{reverse:true,short:'Triose-P isomerase'}],
    ['aldC','Cytosolic fructose-bisphosphate aldolase','c',ana,'dhap.c','fbp.c','dhap:-1 gap:-1 fbp:1',{short:'Aldolase'}],
    ['fbpC','Cytosolic fructose-bisphosphatase','c',ana,'fbp.c','f6p.c','fbp:-1 f6p:1 pi:1',{short:'FBPase'}],
    ['pgiC','Cytosolic phosphoglucose isomerase','c',sh,'f6p.c','g6p.c','f6p:-1 g6p:1',{reverse:true,short:'Phosphoglucose isomerase'}],
    ['pgmC','Cytosolic phosphoglucomutase','c',sh,'g6p.c','g1p.c','g6p:-1 g1p:1',{reverse:true,short:'Phosphoglucomutase'}],
    ['ugpC','UDP-glucose pyrophosphorylase','c',ana,'g1p.c','udpglc.c','g1p:-1 utp:-1 udpglc:1 ppi:1'],
    ['sps','Sucrose-phosphate synthase','c',ana,'udpglc.c','sucrose6p.c','udpglc:-1 f6p:-1 sucrose6p:1 udp:1',{junction:[1950,1890],ins:['f6p.c']}],
    ['spp','Sucrose-phosphate phosphatase','c',ana,'sucrose6p.c','sucrose.c','sucrose6p:-1 sucrose:1 pi:1'],
  ],'S20 pp. 54–93 · Calvin cycle, starch and sucrose');
  pathway(view,'calvin','Calvin cycle','co2.p','gap.p',
    {rubisco:3,pgkPlant:6,gapdhPlant:6,tpiPlant:2,aldF:1,fbpPlant:1,tkPlant1:1,aldS:1,sbpPlant:1,tkPlant2:1,rpiPlant:1,rpePlant:2,prk:3},
    {tone:ana,cycle:true,region:'Chloroplast stroma',landmark:[1760,555,'CALVIN CYCLE'],
      note:'Three CO₂ give one net triose phosphate. Regeneration returns the three ribulose bisphosphate acceptors.'});
  pathway(view,'starch','Starch synthesis','f6p.p','starch.p',{pgiPlant:1,pgmPlant:1,agpase:1,starchSynth:1},{tone:ana,region:'Chloroplast stroma'});
  pathway(view,'sucrose','Sucrose synthesis','gap.c','sucrose.c',{tpiC:2,aldC:2,fbpC:2,pgiC:1,pgmC:1,ugpC:1,sps:1,spp:1},
    {tone:ana,landmark:[2090,1570,'SUCROSE SYNTHESIS']});
}

function photorespiration(view) {
  outline(view,'peroxisome','M 155 700 C 230 484 522 487 689 676 C 859 862 758 1141 571 1271 C 395 1393 139 1236 117 1043 C 100 878 81 803 155 700 Z');
  outline(view,'outer-membrane','M 110 1375 C 372 1277 719 1382 882 1545 C 1048 1690 982 1848 767 1900 C 497 1963 226 1930 76 1780 C -75 1634 -74 1441 110 1375 Z');
  outline(view,'inner-membrane','M 143 1424 C 412 1348 710 1456 846 1580 C 967 1725 946 1828 742 1858 C 479 1899 231 1862 108 1745 C -19 1632 -22 1493 143 1424 Z');
  region(view,'g',[100,580,803,1360],'PEROXISOME',418,701,'region perox-region');
  region(view,'m',[0,1340,1000,1915],'MITOCHONDRIAL MATRIX',443,1510,'region matrix');
  place(view,{
    'phosphoglycolate.p':[1190,206,0,-29], 'glycolate.p':[953,300,0,-27],
    'glycolate.c':[718,401,0,-29], 'glycolate.g':[420,790,0,-27],
    'glyoxylate.g':[314,1010], 'gly.g':[384,1190,0,32],
    'gly.m':[276,1620,0,-26], 'ser.m':[653,1660,0,-25], 'ser.g':[580,1080,0,27],
    'hydroxypyruvate.g':[624,876,0,-27], 'glycerate.g':[555,695,0,25],
    'glycerate.c':[692,535,0,-24], 'glycerate.p':[888,535,0,-24],
  });
  roads(view,[
    ['rubiscoO','Rubisco oxygenation','p',cat,'rubp.p','phosphoglycolate.p','rubp:-1 o2:-1 phosphoglycolate:1 pg3:1',{bend:85}],
    ['pglp','Phosphoglycolate phosphatase','p',cat,'phosphoglycolate.p','glycolate.p','phosphoglycolate:-1 glycolate:1 pi:1'],
    ['plggOut','Chloroplast glycolate/glycerate exchange','p',tr,'glycolate.p','glycolate.c',
      'glycolate.p:-1 glycerate.c:-1 glycolate.c:1 glycerate.p:1',{short:'PLGG1',parallel:[['glycerate.c','glycerate.p',-18]],pairs:[['glycolate.p','glycolate.c'],['glycerate.c','glycerate.p']]}],
    ['bass6','BASS6-dependent glycolate export','p',tr,'glycolate.p','glycolate.c','glycolate.p:-1 glycolate.c:1',{short:'BASS6',bend:31,url:'https://doi.org/10.1105/tpc.16.00775',description:'BASS6 provides the additional export flux accompanying exchange through PLGG1.'}],
    ['glyt','Glycolate entry into peroxisome','g',tr,'glycolate.c','glycolate.g','glycolate.c:-1 glycolate.g:1'],
    ['gox','Glycolate oxidase','g',cat,'glycolate.g','glyoxylate.g','glycolate:-1 o2:-1 glyoxylate:1 peroxide:1'],
    ['ggt','Glutamate–glyoxylate aminotransferase','g',sh,'glyoxylate.g','gly.g','glyoxylate:-1 glu:-1 gly:1 akg:1',{short:'Glutamate–glyoxylate AT',cofactors:['PLP']}],
    ['glyPort','Glycine transfer to mitochondrion','m',tr,'gly.g','gly.m','gly.g:-1 gly.m:1'],
    ['gdc','Glycine decarboxylase and SHMT','m',cat,'gly.m','ser.m','gly:-2 nad:-1 ser:1 co2:1 ammonium:1 nadh:1',
      {short:'GDC + SHMT',description:'Two glycine molecules produce one serine, one CO₂, one ammonia and one mitochondrial NADH.'}],
    ['serPort','Serine transfer to peroxisome','g',tr,'ser.m','ser.g','ser.m:-1 ser.g:1'],
    ['sgt','Serine–glyoxylate aminotransferase','g',sh,'ser.g','hydroxypyruvate.g','ser:-1 glyoxylate:-1 hydroxypyruvate:1 gly:1',{short:'Serine–glyoxylate AT',cofactors:['PLP']}],
    ['hpr','Hydroxypyruvate reductase','g',sh,'hydroxypyruvate.g','glycerate.g','hydroxypyruvate:-1 nadh:-1 glycerate:1 nad:1'],
    ['gpOut','Glycerate exit from peroxisome','g',tr,'glycerate.g','glycerate.c','glycerate.g:-1 glycerate.c:1'],
    ['gkPlant','Chloroplast glycerate kinase','p',ana,'glycerate.p','pg3.p','glycerate:-1 atp:-1 pg3:1 adp:1',{bend:-100}],
  ],'S20 pp. 94–97 · Photorespiration');
  pathway(view,'photorespiration','Photorespiration','rubp.p','pg3.p',
    {rubiscoO:2,pglp:2,plggOut:1,bass6:1,glyt:2,gox:2,ggt:1,glyPort:2,gdc:1,serPort:1,sgt:1,hpr:1,gpOut:1,gkPlant:1},
    {cycle:true,tone:cat,region:'Chloroplast, peroxisome and mitochondrion',landmark:[417,424,'PHOTORESPIRATION'],
      note:'Rubisco oxygenation starts a carbon-recovery pathway spanning three organelles. The transport scheme shows the coupled chloroplast exchange and its separate pool locations.'});
}

function c4Mesophyll(view) {
  place(view,{
    'co2.e':[-505,309], 'co2.c':[-220,309], 'hco3.c':[50,350], 'pep.c':[310,455,0,-25,'middle',true],
    'oaa.c':[612,440], 'oaa.p':[1010,456,0,26], 'mal.p':[1410,525,0,-30,'middle',true],
    'mal.c':[1990,721,0,-25], 'mal.e':[2890,722,0,-27,'middle',true,'Malate to|bundle sheath'],
    'pyr.e':[2890,1160,0,30,'middle',true,'Pyruvate from|bundle sheath'],
    'pyr.c':[2240,1250,0,-27], 'pyr.p':[1840,1230,0,-27], 'pep.p':[1090,655,0,-27],
  });
  roads(view,[
    ['atm','CO₂ diffusion','pm',tr,'co2.e','co2.c','co2.e:-1 co2.c:1',{reverse:true}],
    ['ca','Carbonic anhydrase','c',sh,'co2.c','hco3.c','co2:-1 hco3:1',{reverse:true}],
    ['pepc','Phosphoenolpyruvate carboxylase','c',ana,'pep.c','oaa.c','pep:-1 hco3:-1 oaa:1 pi:1',
      {short:'PEPC',junction:[485,452],ins:['hco3.c']}],
    ['omt1','Oxaloacetate / malate exchange','p',tr,'oaa.c','oaa.p','oaa.c:-1 mal.p:-1 oaa.p:1 mal.c:1',
      {short:'OMT1',parallel:[['mal.p','mal.c',-20]],pairs:[['oaa.c','oaa.p'],['mal.p','mal.c']],url:'https://pubmed.ncbi.nlm.nih.gov/14988489/'}],
    ['mdh4','Chloroplast NADP-malate dehydrogenase','p',ana,'oaa.p','mal.p','oaa:-1 nadph:-1 mal:1 nadp:1',{short:'NADP–malate DH'}],
    ['malOut','Malate at the mesophyll–bundle sheath boundary','pm',tr,'mal.c','mal.e','mal.c:-1 mal.e:1',{short:'Malate export'}],
    ['pyrIn','Pyruvate at the mesophyll boundary','pm',tr,'pyr.e','pyr.c','pyr.e:-1 pyr.c:1',{short:'Pyruvate uptake'}],
    ['pyrStroma','Chloroplast pyruvate uptake','p',tr,'pyr.c','pyr.p','pyr.c:-1 pyr.p:1'],
    ['ppdk','Pyruvate phosphate dikinase','p',ana,'pyr.p','pep.p','pyr:-1 atp:-1 pi:-1 pep:1 amp:1 ppi:1',{short:'PPDK',bend:-132}],
    ['pepStroma','Chloroplast PEP / phosphate exchange','p',tr,'pep.p','pep.c','pep.p:-1 pi.c:-1 pep.c:1 pi.p:1',{short:'PEP / phosphate exchange',bend:100}],
  ],'S20 pp. 98–102 · Maize mesophyll C₄ shuttle');
  pathway(view,'c4Mesophyll','C₄ carbon concentration · Mesophyll','pyr.e','mal.e',
    {pyrIn:1,pyrStroma:1,ppdk:1,pepStroma:1,atm:1,ca:1,pepc:1,omt1:1,mdh4:1,malOut:1},
    {tone:ana,region:'Cytosol and chloroplast stroma',landmark:[390,665,'C₄ CARBON CAPTURE'],
      note:'Malate leaves toward bundle sheath and pyruvate returns. Chloroplast PPDK restores PEP.'});
}

function c4Sheath(view) {
  place(view,{
    'mal.e':[-495,596,0,-26,'middle',true,'Malate from|mesophyll'],
    'mal.c':[-100,607,0,-25], 'mal.p':[1060,578,0,-26], 'pyr.p':[1290,785,0,25],
    'pyr.c':[560,775,0,26], 'pyr.e':[-500,968,0,25,'middle',true,'Pyruvate to|mesophyll'],
  });
  roads(view,[
    ['malIn','Malate at the bundle-sheath boundary','pm',tr,'mal.e','mal.c','mal.e:-1 mal.c:1',{short:'Malate uptake'}],
    ['dct2','Chloroplast dicarboxylate transport','p',tr,'mal.c','mal.p','mal.c:-1 mal.p:1',
      {short:'DCT2 · malate uptake',url:'https://pubmed.ncbi.nlm.nih.gov/14988489/',
        description:'Shows the physiological malate uptake leg. Specific counter-substrate and coupling are represented at the teaching-map level.'}],
    ['nadpme','NADP-dependent malic enzyme','p',cat,'mal.p','co2.p','mal:-1 nadp:-1 co2:1 pyr:1 nadph:1',
      {short:'NADP–malic enzyme',junction:[1150,485],outs:['pyr.p']}],
    ['pyrExportStroma','Chloroplast pyruvate export','p',tr,'pyr.p','pyr.c','pyr.p:-1 pyr.c:1',{bend:-48}],
    ['pyrOut','Pyruvate at the bundle-sheath boundary','pm',tr,'pyr.c','pyr.e','pyr.c:-1 pyr.e:1',{short:'Pyruvate export',bend:-60}],
  ],'S20 pp. 98–102 · Maize bundle sheath C₄ shuttle');
  pathway(view,'c4Sheath','C₄ carbon concentration · Bundle sheath','mal.e','pyr.e',
    {malIn:1,dct2:1,nadpme:1,pyrExportStroma:1,pyrOut:1},
    {tone:cat,region:'Cytosol and chloroplast stroma',landmark:[365,1050,'C₄ DECARBOXYLATION'],
      note:'CO₂ released by NADP–malic enzyme enters the local Calvin cycle. Pyruvate returns to mesophyll.'});
}

export function leafProfiles() {
  const mesophyll=leaf('c4-mesophyll','C₄ maize mesophyll');
  const sheath=leaf('c4-sheath','C₄ maize bundle sheath');
  const c3=leaf('c3','C₃ leaf mesophyll');
  light(mesophyll,true);
  c4Mesophyll(mesophyll);
  light(sheath,false);
  calvin(sheath);
  c4Sheath(sheath);
  light(c3,true);
  calvin(c3);
  place(c3,{'co2.e':[-488,330,0,-29],'co2.c':[390,355,0,-24]});
  roads(c3,[
    ['co2Air','Carbon dioxide diffusion into mesophyll','pm',tr,'co2.e','co2.c','co2.e:-1 co2.c:1',{short:'CO₂ diffusion'}],
    ['co2Stroma','Carbon dioxide supply to stroma','p',tr,'co2.c','co2.p','co2.c:-1 co2.p:1',{short:'CO₂ diffusion'}],
  ],'S20 pp. 58–69');
  photorespiration(c3);
  starchMobilization(c3);
  const netCalvin=Object.fromEntries(Object.entries(c3.routes.calvin.steps).map(([id,n])=>[id,4*n]));
  pathway(c3,'fixationToSugar','Carbon dioxide to sucrose','co2.e','sucrose.c',{
    co2Air:12,co2Stroma:12,...netCalvin,tpt:4,...c3.routes.sucrose.steps,
  },{tone:ana,region:'Chloroplast and cytosol',note:'Carbon fixation, triose-phosphate export and cytosolic sucrose synthesis. Requires ATP, NADPH and inorganic phosphate.'});
  for (const view of [sheath,c3]) {
    smoothCorridor(view,['rubisco','pgkPlant','gapdhPlant','tpiPlant','aldF','fbpPlant','tkPlant1','aldS','sbpPlant']);
    smoothCorridor(view,['tpt','tpiC','aldC','fbpC','pgiC','pgmC','ugpC','sps','spp']);
  }
  smoothCorridor(c3,['glyPort','gdc','serPort','sgt','hpr','gpOut']);
  return [mesophyll,sheath,c3];
}

function starchMobilization(view) {
  place(view,{'maltose.p':[2340,897,0,-25], 'maltose.c':[2690,966,0,25,'middle',true]});
  roads(view,[
    ['bam','Chloroplast β-amylase','p',cat,'starch.p','maltose.p','starch:-2 maltose:1',{
      detail:true,short:'β-Amylase',description:'One maltose released from two glucosyl residues at an accessible starch chain end.',
    }],
    ['mex','Chloroplast maltose export','p',tr,'maltose.p','maltose.c','maltose.p:-1 maltose.c:1',{
      detail:true,short:'MEX1',url:'https://pubmed.ncbi.nlm.nih.gov/14704427/',
    }],
  ],'S14 pp. 46–50; S20 pp. 54–57 · Starch mobilization');
  pathway(view,'starchBreakdown','Leaf starch mobilization','starch.p','maltose.c',{bam:1,mex:1},{
    tone:cat,region:'Chloroplast and cytosol',
    note:'Leaf starch supplies cytosolic carbohydrate through maltose export. The enzyme arrows follow a representative chain end through β-amylase and MEX1.',
  });
}

export function seedProfile(){
  const view=profile('oilseed','Germinating Arabidopsis oilseed', 'S16 pp. 54–62; S17 pp. 43–45; S20 pp. 31–33',{
    extent:[-420,-300,4430,2660],respiratoryCredit:false,
  });
  outline(view,'cell-boundary','M -254 14 C 425 -245 1380 -225 2205 -225 C 2950 -237 3900 -223 4222 120 C 4437 347 4320 1190 4330 1850 C 4325 2210 4010 2480 3490 2500 C 2810 2560 1470 2470 744 2410 C 318 2375 -176 2333 -244 1890 C -315 1420 -365 1340 -341 850 C -325 508 -413 184 -254 14 Z');
  outline(view,'peroxisome','M 395 575 C 990 345 1530 457 1865 670 C 2260 921 2320 1410 2158 1806 C 1985 2230 1329 2170 883 2144 C 456 2118 269 1795 205 1450 C 115 1072 33 727 395 575 Z');
  outline(view,'outer-membrane','M 2700 1130 C 3100 920 3690 950 3980 1120 C 4200 1260 4210 1610 4090 1770 C 3910 2020 3240 2020 2890 1880 C 2610 1776 2470 1633 2470 1460 C 2470 1300 2590 1187 2700 1130 Z');
  outline(view,'inner-membrane','M 2730 1190 C 3090 1011 3670 1011 3927 1170 C 4101 1290 4120 1555 4052 1708 C 3941 1920 3320 1964 2950 1835 C 2710 1750 2540 1622 2545 1450 C 2549 1320 2640 1251 2730 1190 Z');
  outline(view,'lipid-droplet','M -135 154 C -2 34 266 64 293 235 C 311 400 98 474 -52 381 C -135 322 -206 231 -135 154 Z');
  region(view,'c',[-230,-190,4240,2400],'CYTOSOL',1250,-25);
  region(view,'g',[163,462,2240,2130],'GLYOXYSOME',1010,578,'region perox-region');
  region(view,'m',[2540,1070,4150,1940],'MITOCHONDRIAL MATRIX',3330,1735,'region matrix');
  region(view,'d',[-170,30,300,460],'LIPID DROPLET',64,134,'region lipid-region');
  place(view,{
    'tag.d':[68,245,0,28,'middle',true,'Storage TAG'], 'fatty.c':[81,476,0,-26],
    'glycerol.c':[-165,620,0,25], 'glycerol3p.c':[-35,2160,0,25], 'accoa.g':[760,1710,0,27,'middle',true],
    'palmcoa.c':[93,724,0,-25],
    'oaa.g':[1105,1260,0,30], 'cit.g':[1355,845,0,26],
    'cit.c':[1370,289,0,-27], 'icit.c':[1785,285,0,-27],
    'icit.g':[1840,850,0,28], 'glyoxylate.g':[1825,1310,0,-27],
    'mal.g':[1500,1810,0,28], 'mal.c':[1720,2260,0,27], 'oaa.c':[2340,2169,0,29],
    'suc.g':[2070,1100,0,-27,'middle',true], 'suc.c':[2380,1160,0,-27],
    'suc.m':[2820,1280,0,-27], 'fum.m':[3380,1420,0,28], 'mal.m':[3810,1265,0,28],
    'mal.i':[3860,1120,0,-27],
    'pep.c':[2450,2100,0,-28], 'pg2.c':[2690,2215,0,28], 'pg3.c':[2935,2250,0,26],
    'bpg.c':[3160,2235,0,26], 'gap.c':[3370,2100,0,-25], 'dhap.c':[3240,1930,0,-26],
    'fbp.c':[3585,2090,0,-26], 'f6p.c':[3850,2050,0,29],
    'g6p.c':[4075,1825,0,-24], 'g1p.c':[4085,1555,0,26],
    'udpglc.c':[4070,1293,0,-26], 'sucrose6p.c':[3960,870,0,26], 'sucrose.c':[3900,575,0,-26,'middle',true],
    'peroxide.g':[460,1180,0,26], 'o2.g':[360,953,0,-25],
  });
  betaOxidation(view,{location:'g',coordinates:[[325,850],[490,978],[580,1125],[548,1335],[495,1580]]});
  roads(view,[
    ['seedLipase','Storage oil lipolysis','d',cat,'tag.d','fatty.c','tag.d:-1 fatty.c:3 glycerol.c:1',
      {junction:[68,372],outs:['glycerol.c'],description:'Net mobilization of a representative triacylglycerol from the seed lipid droplet.'}],
    ['seedGlyk','Glycerol kinase','c',ana,'glycerol.c','glycerol3p.c',
      'glycerol:-1 atp:-1 glycerol3p:1 adp:1',{detail:true,d:'M -165 620 C -281 1040 -276 1880 -35 2160'}],
    ['seedGpd','Glycerol 3-phosphate dehydrogenase','c',sh,'glycerol3p.c','dhap.c',
      'glycerol3p:-1 nad:-1 dhap:1 nadh:1',
      {detail:true,d:'M -35 2160 C 786 2490 2505 2500 3070 2300 C 3240 2240 3285 2070 3240 1930'}],
    ['seedLACS','Long-chain acyl-CoA synthetase','c',ana,'fatty.c','palmcoa.c','fatty:-1 coa:-1 atp:-1 palmcoa:1 amp:1 ppi:1',{short:'Acyl-CoA synthetase'}],
    ['seedCTS','Peroxisomal fatty acid entry','g',tr,'palmcoa.c','palmcoa.g',
      'palmcoa.c:-1 atp.g:-1 coa.g:-1 palmcoa.g:1 coa.c:1 amp.g:1 ppi.g:1',
      {short:'Peroxisomal acyl entry',description:'Course-level net uptake and internal activation. The peroxisomal ABC transporter participates in acyl uptake; activation chemistry is represented explicitly.'}],
    ['seedCs','Glyoxysomal citrate synthase','g',ana,'oaa.g','cit.g','oaa:-1 accoa:-1 cit:1 coa:1',
      {junction:[1195,1070],ins:['accoa.g'],bend:33,short:'Citrate synthase'}],
    ['seedCitOut','Citrate export','g',tr,'cit.g','cit.c','cit.g:-1 cit.c:1'],
    ['seedAco','Cytosolic aconitase','c',sh,'cit.c','icit.c','cit:-1 icit:1',{reverse:true}],
    ['seedIsoIn','Isocitrate import','g',tr,'icit.c','icit.g','icit.c:-1 icit.g:1'],
    ['icl','Isocitrate lyase','g',cat,'icit.g','glyoxylate.g','icit:-1 glyoxylate:1 suc:1',
      {junction:[1850,1070],outs:['suc.g']}],
    ['mls','Malate synthase','g',ana,'glyoxylate.g','mal.g','glyoxylate:-1 accoa:-1 mal:1 coa:1',
      {junction:[1720,1570],ins:['accoa.g'],bend:-30}],
    ['seedOaaReturn','Glyoxysomal oxaloacetate return · working model','g',tr,'oaa.c','oaa.g','oaa.c:-1 oaa.g:1',
      {short:'Proposed OAA return',uncertain:true,bend:147,description:'Oxaloacetate return is one working model. The transported species and mechanism remain uncertain.',url:'https://doi.org/10.1111/j.1365-313X.2007.03055.x'}],
    ['seedMalOut','Glyoxysomal malate exit · working model','g',tr,'mal.g','mal.c','mal.g:-1 mal.c:1',
      {short:'Proposed malate export',uncertain:true,bend:51,description:'Proposed glyoxysomal malate export is shown as a teaching model.',url:'https://doi.org/10.1111/j.1365-313X.2007.03055.x'}],
    ['seedMdh','Cytosolic malate dehydrogenase','c',sh,'mal.c','oaa.c','mal:-1 nad:-1 oaa:1 nadh:1',{reverse:true}],
    ['seedSuccOut','Succinate exit from glyoxysome','g',tr,'suc.g','suc.c','suc.g:-1 suc.c:1'],
    ['seedSuccM','Mitochondrial succinate supply','m',tr,'suc.c','suc.m','suc.c:-1 suc.m:1'],
    ['seedSDH','Succinate dehydrogenase','q',cat,'suc.m','fum.m','suc.m:-1 q.q:-1 fum.m:1 qh2.q:1',
      {mapOmit:['q.q','qh2.q'],boundStates:coreReactions.sdh.boundStates}],
    ['seedFum','Mitochondrial fumarase','m',sh,'fum.m','mal.m','fum:-1 mal:1',{reverse:true}],
    ['seedMalMem','Mitochondrial malate exit','q',tr,'mal.m','mal.i','mal.m:-1 mal.i:1'],
    ['seedMalCyt','Outer membrane malate passage','i',tr,'mal.i','mal.c','mal.i:-1 mal.c:1',{bend:265}],
    ['seedPepck','Cytosolic phosphoenolpyruvate carboxykinase','c',ana,'oaa.c','pep.c','oaa:-1 atp:-1 pep:1 adp:1 co2:1',{short:'ATP-dependent PEPCK'}],
    ['seedPgmut','Phosphoglucomutase','c',sh,'g6p.c','g1p.c','g6p:-1 g1p:1',{reverse:true}],
    ['seedUGP','UDP-glucose pyrophosphorylase','c',ana,'g1p.c','udpglc.c','g1p:-1 utp:-1 udpglc:1 ppi:1'],
    ['seedSps','Sucrose-phosphate synthase','c',ana,'udpglc.c','sucrose6p.c','udpglc:-1 f6p:-1 sucrose6p:1 udp:1'],
    ['seedSpp','Sucrose-phosphate phosphatase','c',ana,'sucrose6p.c','sucrose.c','sucrose6p:-1 sucrose:1 pi:1'],
  ],view.source);
  for (const [id,from,to] of [
    ['pgi','g6p.c','f6p.c'],['fbpase','fbp.c','f6p.c'],['tpi','dhap.c','gap.c'],
    ['ald','fbp.c','gap.c'],['gapdh','gap.c','bpg.c'],['pgk','bpg.c','pg3.c'],
    ['pgm','pg3.c','pg2.c'],['eno','pg2.c','pep.c'],
  ]) edge(view,id,{...coreReactions[id],regulation:[]},from,to,id==='ald'?{junction:[3520,2050],outs:['dhap.c']}:{});
  pathway(view,'glyoxylate','Glyoxylate cycle','accoa.g','suc.g',
    {seedCs:1,seedCitOut:1,seedAco:1,seedIsoIn:1,icl:1,mls:1,seedMalOut:1,seedMdh:1,seedOaaReturn:1},
    {cycle:true,region:'Glyoxysome and cytosol',landmark:[1470,1190,'GLYOXYLATE CYCLE'],
      note:'Two acetyl groups give one net succinate. The dotted malate/oxaloacetate crossing in this Arabidopsis working model is mechanistically unresolved.'});
  pathway(view,'oilToSugar','Succinate to sucrose','suc.c','sucrose.c',
    {seedSuccM:4,seedSDH:4,seedFum:4,seedMalMem:4,seedMalCyt:4,seedMdh:4,seedPepck:4,
      eno:-4,pgm:-4,pgk:-4,gapdh:-4,tpi:-2,ald:-2,fbpase:2,pgi:-1,seedPgmut:1,seedUGP:1,seedSps:1,seedSpp:1},
    {tone:ana,region:'Mitochondrion and cytosol',note:'Succinate formed by the glyoxylate cycle supplies mitochondrial malate. The cytosolic route then synthesizes sucrose.'});
  pathway(view,'glycerolEntry','Reserve glycerol to triose phosphate','glycerol.c','dhap.c',
    {seedGlyk:1,seedGpd:1},{tone:ana,region:'Cytosol',note:'The glycerol released alongside fatty acids enters sugar synthesis as DHAP.'});
  smoothCorridor(view,['seedCitOut','seedAco','seedIsoIn']);
  smoothCorridor(view,['seedSuccOut','seedSuccM','seedSDH','seedFum','seedMalMem']);
  smoothCorridor(view,['seedPgmut','seedUGP','seedSps','seedSpp']);
  return view;
}
