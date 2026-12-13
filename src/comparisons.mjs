import { additionalChemicals } from './chemistry.mjs';
import { profile, glycolysis, changeCore, place, roads, pathway, outline, region } from './network.mjs';

for (const [id,name,formula,charge] of [
  ['pregnenolone','Pregnenolone','C21H32O2',0],
  ['progesterone','Progesterone','C21H30O2',0],
  ['hydroxyprogesterone','17α-Hydroxyprogesterone','C21H30O3',0],
  ['deoxycortisol','11-Deoxycortisol','C21H30O4',0],
  ['cortisol','Cortisol','C21H30O5',0],
  ['isocaproaldehyde','Isocaproaldehyde','C6H12O',0],
]) additionalChemicals[id]={id,name,formula,charge,color:'lipid',aliases:''};

function microbe(id,name,source,extent,core=[]) {
  const view=profile(id,name,source,{extent,core,respiratoryCredit:false});
  const [x1,y1,x2,y2]=extent;
  const x=x2-x1,y=y2-y1;
  outline(view,'cell-boundary',
    `M ${x1+x*.12} ${y1+y*.14} C ${x1+x*.38} ${y1+y*.02} ${x1+x*.83} ${y1+y*.04} ${x1+x*.9} ${y1+y*.21} C ${x1+x*.96} ${y1+y*.39} ${x1+x*.96} ${y1+y*.81} ${x1+x*.83} ${y1+y*.88} C ${x1+x*.69} ${y1+y*.95} ${x1+x*.2} ${y1+y*.96} ${x1+x*.11} ${y1+y*.82} C ${x1+x*.03} ${y1+y*.68} ${x1+x*.02} ${y1+y*.24} ${x1+x*.12} ${y1+y*.14} Z`);
  return view;
}

function yeast() {
  const view=microbe('yeast','Budding yeast', 'S14 pp. 38–43 · Yeast fermentation',[-115,-90,1880,1500],glycolysis);
  changeCore(view,'gk',{name:'Yeast hexokinase',short:'Hexokinase',aliases:'HXK',ec:'2.7.1.1',regulation:[]});
  for (const id of ['pfk','ald','pk']) changeCore(view,id,{aliases:'',regulation:[]});
  place(view,{'acetaldehyde.c':[1260,1133,0,-28,'middle',true], 'ethanol.c':[1515,1204,0,28,'middle',true],
    'ethanol.e':[1790,1240,0,29,'middle',true,'Ethanol outside']});
  roads(view,[
    ['pdc','Pyruvate decarboxylase','c','cat','pyr.c','acetaldehyde.c','pyr:-1 acetaldehyde:1 co2:1',{cofactors:['TPP','Mg²⁺']}],
    ['adh','Alcohol dehydrogenase','c','cat','acetaldehyde.c','ethanol.c','acetaldehyde:-1 nadh:-1 ethanol:1 nad:1',{reverse:true,cofactors:['Zn²⁺']}],
    ['etohOut','Ethanol diffusion','pm','transport','ethanol.c','ethanol.e','ethanol.c:-1 ethanol.e:1',{reverse:true}],
  ],view.source);
  pathway(view,'ethanol','Alcoholic fermentation','glc.c','ethanol.e',{
    gk:1,pgi:1,pfk:1,ald:1,tpi:1,gapdh:2,pgk:2,pgm:2,eno:2,pk:2,pdc:2,adh:2,etohOut:2,
  },{tone:'cat',landmark:[1290,886,'ALCOHOLIC FERMENTATION'],note:'Reduction of acetaldehyde regenerates the cytosolic NAD⁺ consumed during glycolysis.'});
  return view;
}

function bacteria() {
  const view=microbe('ecoli','E. coli · acetate utilization','S16 pp. 54–63 · Bacterial glyoxylate bypass and regulation',[-250,-250,2070,1560]);
  place(view,{
    'acetate.e':[-205,495,0,-26], 'acetate.c':[126,495,0,-27], 'accoa.c':[451,555,0,27,'middle',true],
    'oaa.c':[776,365,0,-28,'middle',true], 'cit.c':[1135,334,0,-27], 'icit.c':[1435,531,0,-26],
    'glyoxylate.c':[1330,855,0,31,'middle',true], 'mal.c':[936,1047,0,28],
    'suc.c':[1740,774,0,28,'middle',true], 'akg.c':[1700,373,0,-27],
  });
  roads(view,[
    ['acetatePort','Acetate uptake','pm','transport','acetate.e','acetate.c','acetate.e:-1 acetate.c:1'],
    ['acetateActivate','Acetyl-CoA synthetase','c','ana','acetate.c','accoa.c','acetate:-1 coa:-1 atp:-1 accoa:1 amp:1 ppi:1'],
    ['bcs','Citrate synthase','c','ana','oaa.c','cit.c','oaa:-1 accoa:-1 cit:1 coa:1',{ins:['accoa.c'],junction:[894,391]}],
    ['baco','Aconitase','c','shared','cit.c','icit.c','cit:-1 icit:1',{reverse:true,bend:-45}],
    ['bicl','Isocitrate lyase','c','cat','icit.c','glyoxylate.c','icit:-1 glyoxylate:1 suc:1',{junction:[1430,704],outs:['suc.c']}],
    ['bmls','Malate synthase','c','ana','glyoxylate.c','mal.c','glyoxylate:-1 accoa:-1 mal:1 coa:1'],
    ['bmdh','Malate dehydrogenase','c','shared','mal.c','oaa.c','mal:-1 nad:-1 oaa:1 nadh:1',{reverse:true,bend:-190}],
    ['bidh','Isocitrate dehydrogenase (NADP⁺)','c','cat','icit.c','akg.c','icit:-1 nadp:-1 akg:1 nadph:1 co2:1',
      {regulation:[{regulator:'AceK',effect:'Inhibition',mechanism:'Phosphorylation',description:'AceK phosphorylation suppresses isocitrate dehydrogenase activity and shifts carbon toward the glyoxylate bypass on acetate.'}]}],
  ],view.source);
  pathway(view,'bypass','Glyoxylate cycle','accoa.c','suc.c',{bcs:1,baco:1,bicl:1,bmls:1,bmdh:1},
    {cycle:true,region:'Cytosol',landmark:[1100,641,'GLYOXYLATE CYCLE']});
  return view;
}

function diazotroph() {
  const view=microbe('diazotroph','Azotobacter · nitrogen assimilation','S22 pp. 2–21 · Biological nitrogen fixation',[-250,-240,2010,1070]);
  place(view,{'n2.e':[-205,430,0,-26], 'n2.c':[175,430,0,-26], 'ammonium.c':[590,438,0,-26,'middle',true],
    'glu.c':[960,200,0,-28,'middle',true], 'gln.c':[1325,474,0,-26,'middle',true], 'akg.c':[1640,698,0,-26]});
  roads(view,[
    ['n2In','Nitrogen diffusion','pm','transport','n2.e','n2.c','n2.e:-1 n2.c:1'],
    ['fixN','Mo-nitrogenase','c','ana','n2.c','ammonium.c','n2:-1 electron:-8 atp:-16 ammonium:2 h2:1 adp:16 pi:16',
      {cofactors:['FeMo cofactor','Fe–S centers'],description:'Nitrogenase uses reducing equivalents and ATP to reduce N₂, with obligatory H₂ formation.'}],
    ['gs','Glutamine synthetase','c','ana','ammonium.c','gln.c','ammonium:-1 glu:-1 atp:-1 gln:1 adp:1 pi:1',
      {ins:['glu.c'],junction:[1040,451]}],
    ['gogat','Glutamate synthase','c','ana','gln.c','glu.c','gln:-1 akg:-1 nadph:-1 glu:2 nadp:1',
      {ins:['akg.c'],junction:[1500,307],cofactors:['Flavins and iron–sulfur centers']}],
  ],view.source);
  pathway(view,'nitrogen','Nitrogen fixation and assimilation','n2.e','glu.c',{n2In:1,fixN:1,gs:2,gogat:2},
    {tone:'ana',landmark:[1000,790,'NITROGEN FIXATION']});
  return view;
}

function steroid() {
  const view=profile('steroid','Adrenal cortical steroidogenic cell','S21 pp. 70–73 · Steroid hormone biosynthesis',{extent:[-50,-140,2250,1310]});
  outline(view,'cell-boundary','M 160 5 C 665 -116 1830 -89 2080 124 C 2240 261 2140 771 2055 1052 C 1970 1244 1620 1240 1130 1247 C 680 1251 205 1257 85 1055 C -67 841 -73 111 160 5 Z');
  outline(view,'outer-membrane','M 615 130 C 1030 71 1620 102 1740 275 C 1832 408 1725 511 1360 559 C 1040 601 757 580 640 448 C 555 353 543 155 615 130 Z');
  outline(view,'inner-membrane','M 697 165 C 1070 124 1560 151 1687 293 C 1766 381 1660 456 1320 503 C 1060 540 801 533 690 421 C 627 352 612 183 697 165 Z');
  outline(view,'er','M 337 677 C 566 629 1009 673 1310 693 C 1506 707 1755 756 1747 861 C 1730 1010 1482 1117 1180 1076 C 822 1027 571 1023 382 965 C 265 929 193 732 337 677 Z');
  region(view,'m',[615,124,1750,555],'MITOCHONDRIAL MATRIX',1150,213,'region matrix');
  region(view,'er',[268,690,1770,1129],'ENDOPLASMIC RETICULUM',1030,971,'region er-region');
  place(view,{'cholesterol.c':[207,300,0,-29], 'cholesterol.m':[773,362,0,-27],
    'pregnenolone.m':[1380,360,0,-25,'middle',true], 'pregnenolone.c':[1450,713,0,-28],
    'progesterone.c':[1150,797,0,-28], 'hydroxyprogesterone.c':[770,791,0,-28],
    'deoxycortisol.c':[488,793,0,-28], 'deoxycortisol.m':[735,488,0,-25], 'cortisol.m':[1470,483,0,27,'middle',true]});
  roads(view,[
    ['stard1','Cholesterol delivery to the inner membrane','q','transport','cholesterol.c','cholesterol.m','cholesterol.c:-1 cholesterol.m:1',
      {short:'StAR-assisted delivery'}],
    ['cyp11a1','Cholesterol side-chain cleavage','q','ana','cholesterol.m','pregnenolone.m',
      'cholesterol.m:-1 nadph.m:-3 o2.m:-3 pregnenolone.m:1 isocaproaldehyde.m:1 nadp.m:3',
      {short:'CYP11A1',solvent:false,description:'Net sequence of two hydroxylations and oxidative C–C scission.',
        cofactors:['Adrenodoxin','Adrenodoxin reductase']}],
    ['pregOut','Pregnenolone transfer to ER-facing pool','q','transport','pregnenolone.m','pregnenolone.c','pregnenolone.m:-1 pregnenolone.c:1'],
    ['hsd3b','3β-Hydroxysteroid dehydrogenase','c','ana','pregnenolone.c','progesterone.c','pregnenolone:-1 nad:-1 progesterone:1 nadh:1',{short:'3β-HSD / isomerase'}],
    ['cyp17a1','Steroid 17α-hydroxylase','c','ana','progesterone.c','hydroxyprogesterone.c','progesterone:-1 nadph:-1 o2:-1 hydroxyprogesterone:1 nadp:1',{short:'CYP17A1'}],
    ['cyp21a2','Steroid 21-hydroxylase','c','ana','hydroxyprogesterone.c','deoxycortisol.c','hydroxyprogesterone:-1 nadph:-1 o2:-1 deoxycortisol:1 nadp:1',{short:'CYP21A2'}],
    ['steroidReturn','11-Deoxycortisol mitochondrial delivery','q','transport','deoxycortisol.c','deoxycortisol.m','deoxycortisol.c:-1 deoxycortisol.m:1'],
    ['cyp11b1','Steroid 11β-hydroxylase','m','ana','deoxycortisol.m','cortisol.m','deoxycortisol:-1 nadph:-1 o2:-1 cortisol:1 nadp:1',{short:'CYP11B1'}],
  ].map(row=>row[0]==='cyp11a1'?[...row.slice(0,6),row[6]+' h.m:-3 h2o.m:4',row[7]]:row),view.source);
  pathway(view,'cortisol','Cortisol biosynthesis','cholesterol.c','cortisol.m',
    {stard1:1,cyp11a1:1,pregOut:1,hsd3b:1,cyp17a1:1,cyp21a2:1,steroidReturn:1,cyp11b1:1},
    {tone:'ana',region:'Mitochondrion and ER-facing cytosol',landmark:[1000,1140,'CORTISOL BIOSYNTHESIS']});
  return view;
}

export const comparisons=()=>[yeast(),bacteria(),diazotroph(),steroid(),
  anoxygenic('purple-type-ii','Purple bacterium · Type II photosynthesis',true),
  anoxygenic('sulfur-type-i','Green sulfur bacterium · Type I photosynthesis',false),
];

for (const [id,name,formula,charge,unit] of [
  ['sulfide','Hydrogen sulfide','H2S',0,false],
  ['sulfur','Elemental sulfur','S',0,false],
  ['bq','Quinone (oxidized state)','',0,true],
  ['bqh2','Quinone (two-electron reduced state)','H2',0,true],
  ['bcyt','Cytochrome carrier (oxidized state)','',0,true],
  ['bcytr','Cytochrome carrier (reduced state)','',-1,true],
  ['bfd','Ferredoxin (oxidized state)','',0,true],
  ['bfdr','Ferredoxin (reduced state)','',-1,true],
]) additionalChemicals[id]={id,name,formula,charge,unit,color:'intermediate',aliases:''};

function anoxygenic(id,name,typeII) {
  const view=microbe(id,name,'S19 Photophosphorylation pp. 25–34, 49 · Bacterial light reactions',[-320,-200,2150,1490]);
  region(view,'c',[90,100,1980,1345],'CYTOSOL',1000,253);
  place(view,{
    'bq.pm':[550,620,0,-25],'bqh2.pm':[995,804,0,-25],
    'bcyt.pm':[1670,570,0,-25],'bcytr.pm':[1730,884,0,-25],
    'adp.c':[770,1190,0,25],'atp.c':[1180,1190,0,25,'middle',true],
  });
  const cycle=[
    ['bcyclic','Cytochrome complex · cyclic return','pm','shared','bqh2.pm','bcytr.pm',
      'bqh2.pm:-1 bcyt.pm:-2 h.c:-2 bq.pm:1 bcytr.pm:2 h.e:4',
      {short:'Cyclic cytochrome transfer',solvent:false,bend:-55}],
    ['batp','Bacterial ATP synthase','pm','ana','adp.c','atp.c',
      'adp.c:-1 pi.c:-1 h.e:-3 atp.c:1 h2o.c:1 h.c:2',
      {short:'ATP synthase',solvent:false,respiratory:true,
        description:'Illustrative three-proton coupling per ATP for the course chemiosmotic scheme. Rotor stoichiometry can vary by organism.'}],
  ];
  if (typeII) {
    cycle.unshift(['p870','P870 type II photochemical reaction center','pm','shared','bq.pm','bqh2.pm',
      'bq.pm:-1 bcytr.pm:-2 photon.c:-2 h.c:-2 bqh2.pm:1 bcyt.pm:2',
      {short:'P870 reaction center',solvent:false,bend:75}]);
  } else {
    place(view,{'sulfide.e':[-285,620,0,-26],'sulfur.e':[-140,895,0,27],
      'bfd.c':[1285,340,0,-27],'bfdr.c':[1380,475,0,-27],
      'nad.c':[1525,1055,0,-26],'nadh.c':[1820,1160,0,29,'middle',true]});
    cycle.push(
      ['sqr','Sulfide oxidation and quinone reduction','pm','cat','sulfide.e','sulfur.e',
        'sulfide.e:-1 bq.pm:-1 sulfur.e:1 bqh2.pm:1',{short:'Sulfide–quinone reductase',solvent:false}],
      ['p840','P840 type I photochemical reaction center','pm','shared','bcytr.pm','bfdr.c',
        'bcytr.pm:-1 bfd.c:-1 photon.c:-1 bcyt.pm:1 bfdr.c:1',{short:'P840 reaction center',solvent:false}],
      ['fdNad','Ferredoxin-dependent NAD⁺ reduction','c','ana','nad.c','nadh.c',
        'nad:-1 bfdr:-2 nadh:1 bfd:2',{short:'Ferredoxin / NAD⁺ reductase'}],
      ['bFdCycle','Ferredoxin-dependent quinone reduction','pm','shared','bfdr.c','bqh2.pm',
        'bfdr.c:-2 bq.pm:-1 h.c:-2 bfd.c:2 bqh2.pm:1',{short:'Ferredoxin cyclic return',solvent:false,bend:65}],
    );
  }
  roads(view,cycle,view.source);
  if (typeII) pathway(view,'typeII','Type II cyclic photophosphorylation','bq.pm','h.e',{p870:1,bcyclic:1},
    {cycle:true,region:'Plasma membrane',landmark:[1190,469,'P870 CYCLIC ELECTRON FLOW'],
      note:'Electrons return to the reaction center through the quinone and cytochrome system. The cycle builds a proton gradient.'});
  else {
    pathway(view,'typeILinear','Type I sulfide-linked electron flow','sulfide.e','nadh.c',{sqr:1,bcyclic:1,p840:2,fdNad:1},
      {region:'Plasma membrane and cytosol',landmark:[750,459,'P840 SULFIDE-LINKED ELECTRON FLOW']});
    pathway(view,'typeICyclic','Type I cyclic electron flow','bfdr.c','h.e',{bFdCycle:1,bcyclic:1,p840:2},
      {cycle:true,region:'Plasma membrane'});
  }
  return view;
}
