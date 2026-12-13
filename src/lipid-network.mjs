import { additionalChemicals } from './chemistry.mjs';
import { place, roads, pathway, outline, region } from './network.mjs';

const [cat,ana,shared,transport]=['cat','ana','shared','transport'];
const flavins=[
  {id:'fad',name:'FAD',n:-1,aliases:'oxidized flavin'},
  {id:'fadh2',name:'FADH₂',n:1,aliases:'FADH2 reduced flavin'},
];
for (const [id,name,formula,charge] of [
  ['etf','ETF (oxidized)','',0],['etfh2','ETF (two-electron reduced)','H2',0],
  ['acp','ACP–SH','H',0],['acacp','Acetyl-ACP','C2H3O',0],['malacp','Malonyl-ACP','C3H2O3',-1],
  ['ketoacp','Acetoacetyl-ACP','C4H5O2',0],['ohacp','3-Hydroxybutyryl-ACP','C4H7O2',0],
  ['enacp','Crotonyl-ACP','C4H5O',0],['butacp','Butyryl-ACP','C4H7O',0],
  ['palacp','Palmitoyl-ACP','C16H31O',0],
]) additionalChemicals[id]={id,name,formula,charge,color:'lipid',aliases:'',unit:true};

export function lipidSynthesis(view,{adipose=false}={}) {
  const coords=adipose?{
    'cit.c':[770,1360], 'accoa.c':[540,1550],
    'glycerol3p.c':[25,925], 'glycerol.c':[-320,1170],
    'palmcoa.c':[1200,1800], 'lpa.c':[375,1170], 'pa.c':[264,1535],
    'dag.c':[76,1790], 'tag.d':[-220,1610], 'mag.d':[-420,1450], 'dag.d':[-435,1730],
    'fatty.c':[1330,2075], 'myristate.c':[1550,2280],
  }:{
    'cit.c':[1040,1660,0,-29], 'accoa.c':[602,1845,0,-29],
    'glycerol3p.c':[-95,1350,0,-28], 'glycerol.c':[-650,1200,0,-22],
    'palmcoa.c':[1790,2280,0,-28], 'lpa.c':[-370,1500],
    'pa.c':[-270,1765,0,-29], 'dag.c':[-710,1940,0,-27],
    'tag.d':[-1050,2110,0,26,'middle',true,'Triacylglycerol'], 'mag.d':[-870,2185,0,27], 'dag.d':[-1085,2300,0,27],
    'fatty.c':[1490,2315,0,-22], 'myristate.c':[1250,2250,0,-22],
  };
  for (const id of ['glycerol3p.c','pa.c','accoa.c']) coords[id][5]=true;
  place(view,coords);
  if (adipose) {
    outline(view,'lipid-droplet','M -585 1360 C -460 1180 -120 1245 15 1455 C 107 1690 -37 1895 -282 1905 C -562 1890 -669 1650 -585 1360 Z');
    region(view,'d',[-625,1250,70,1915],'LIPID DROPLET',-270,1860,'region lipid-region');
  } else {
    outline(view,'lipid-droplet','M -1190 1960 C -1000 1846 -830 1935 -800 2100 C -748 2290 -885 2395 -1090 2360 C -1235 2340 -1300 2090 -1190 1960 Z');
    region(view,'d',[-1270,1910,-790,2400],'LIPID DROPLET',-1040,2015,'region lipid-region');
  }
  const rows=[
    ['acl','ATP citrate lyase','c',ana,'cit.c','accoa.c','cit:-1 coa:-1 atp:-1 accoa:1 oaa:1 adp:1 pi:1',{bend:-30}],
    ['gpd','Glycerol-3-phosphate dehydrogenase','c',shared,'dhap.c','glycerol3p.c','dhap:-1 nadh:-1 glycerol3p:1 nad:1',
      {reverse:true,bend:-180,short:'Glycerol-P dehydrogenase',detail:true}],
    ['glyk','Glycerol kinase','c',ana,'glycerol.c','glycerol3p.c','glycerol:-1 atp:-1 glycerol3p:1 adp:1'],
    ['gpat','Glycerol-3-phosphate acyltransferase','c',ana,'glycerol3p.c','lpa.c','glycerol3p:-1 palmcoa:-1 lpa:1 coa:1',{short:'GPAT'}],
    ['agpat','Lysophosphatidate acyltransferase','c',ana,'lpa.c','pa.c','lpa:-1 palmcoa:-1 pa:1 coa:1',{short:'AGPAT'}],
    ['pap','Phosphatidate phosphatase','c',ana,'pa.c','dag.c','pa:-1 dag:1 pi:1',{short:'Lipin'}],
    ['dgat','Diacylglycerol acyltransferase','c',ana,'dag.c','tag.d','dag:-1 palmcoa:-1 tag.d:1 coa:1',{short:'DGAT'}],
    ['atgl','Adipose triglyceride lipase','d',cat,'tag.d','dag.d','tag:-1 dag:1 fatty.c:1',{short:'ATGL'}],
    ['hsl','Hormone-sensitive lipase','d',cat,'dag.d','mag.d','dag:-1 mag:1 fatty.c:1',{short:'HSL'}],
    ['mgl','Monoacylglycerol lipase','d',cat,'mag.d','glycerol.c','mag:-1 glycerol.c:1 fatty.c:1',{short:'MGL',bend:-30}],
    ['acs','Long-chain acyl-CoA synthetase','c',ana,'fatty.c','palmcoa.c','fatty:-1 coa:-1 atp:-1 palmcoa:1 amp:1 ppi:1',{short:'Acyl-CoA synthetase'}],
  ];
  if (view.geography.nodes['cit.m']) rows.unshift(
    ['citratePort','Citrate / malate exchange','q',transport,'cit.m','cit.c','cit.m:-1 mal.c:-1 cit.c:1 mal.m:1',
      {short:'Citrate carrier',bend:85,detail:true,description:'Net citrate export through the inner-membrane citrate carrier and outer-membrane access. Malate returns as counter-substrate.'}],
  );
  roads(view,rows,'S17 pp. 8–10, 14–18; S21 pp. 2–43');
  pathway(view,'tagAssembly','Triacylglycerol synthesis','glycerol3p.c','tag.d',{gpat:1,agpat:1,pap:1,dgat:1},{
    tone:ana,region:'Cytosol, ER-facing assembly and lipid droplet',landmark:adipose?[335,1310,'TAG SYNTHESIS']:[-720,1725,'TAG SYNTHESIS'],
    note:'One glycerol backbone and three palmitoyl groups give the representative TAG species.',
  });
  pathway(view,'lipolysis','Triacylglycerol mobilization','tag.d','glycerol.c',{atgl:1,hsl:1,mgl:1},{
    tone:cat,region:'Lipid droplet and cytosol',note:'The model follows the sequential release of three fatty acids and one glycerol from a defined TAG species.',
  });
}

export function fattyAcidSynthesis(view) {
  place(view,{
    'malcoa.c':[570,2130,0,25,'middle',true], 'acacp.c':[790,1650,0,-25],
    'malacp.c':[835,2110,0,27], 'ketoacp.c':[1125,1710,0,-25],
    'ohacp.c':[1350,1730,0,-25], 'enacp.c':[1560,1820,0,-25],
    'butacp.c':[1665,1990,0,27], 'palacp.c':[1510,2160,0,-25],
  });
  roads(view,[
    ['acc','Acetyl-CoA carboxylase','c',ana,'accoa.c','malcoa.c','accoa:-1 hco3:-1 atp:-1 malcoa:1 adp:1 pi:1',
      {short:'ACC',cofactors:['Biotin'],regulation:[{regulator:'Citrate',effect:'Activation',mechanism:'Allosteric',description:'Citrate promotes ACC activity in a lipogenic state.'},{regulator:'AMPK',effect:'Inhibition',mechanism:'Phosphorylation',description:'AMP-activated protein kinase phosphorylation inhibits ACC in an energy-poor state.'}]}],
    ['fasAc','FAS · acetyl loading','c',ana,'accoa.c','acacp.c','accoa:-1 acp:-1 acacp:1 coa:1'],
    ['fasMal','FAS · malonyl loading','c',ana,'malcoa.c','malacp.c','malcoa:-1 acp:-1 malacp:1 coa:1'],
    ['fasCond','FAS · condensation','c',ana,'acacp.c','ketoacp.c','acacp:-1 malacp:-1 ketoacp:1 co2:1 acp:1',
      {description:'The mapped ACP thioesters track attached acyl groups. The growing chain is held at the ketosynthase during condensation.'}],
    ['fasKR','FAS · ketoacyl reduction','c',ana,'ketoacp.c','ohacp.c','ketoacp:-1 nadph:-1 ohacp:1 nadp:1'],
    ['fasDH','FAS · dehydration','c',ana,'ohacp.c','enacp.c','ohacp:-1 enacp:1 h2o:1'],
    ['fasER','FAS · enoyl reduction','c',ana,'enacp.c','butacp.c','enacp:-1 nadph:-1 butacp:1 nadp:1'],
    ['fasRounds','FAS · six further elongation rounds','c',ana,'butacp.c','palacp.c',
      'butacp:-1 malacp:-6 nadph:-12 palacp:1 acp:6 co2:6 nadp:12 h2o:6',
      {short:'6 further FAS rounds',description:'Summed condensation, reduction, dehydration and reduction for C₄ to C₁₆. Each repeat consumes one malonyl-ACP and two NADPH.'}],
    ['fasTE','FAS · thioesterase','c',ana,'palacp.c','fatty.c','palacp:-1 fatty:1 acp:1'],
  ],'S21 pp. 2–28');
  pathway(view,'fattySynthesis','Fatty acid synthesis','accoa.c','fatty.c',
    {acc:7,fasAc:1,fasMal:7,fasCond:1,fasKR:1,fasDH:1,fasER:1,fasRounds:1,fasTE:1},
    {tone:ana,landmark:[1140,1940,'FATTY ACID SYNTHESIS'],note:'One acetyl primer and seven malonyl groups produce palmitate. The map expands the first FAS round and groups the following six rounds.'});
}

export function ketones(view, synthesis=false) {
  const location='m';
  const note=synthesis?'S17 pp. 49–52 · Hepatic ketogenesis':'S17 pp. 53–54 · Extrahepatic ketone utilization';
  place(view,synthesis?{
    'aacoa.m':[1580,1400,0,22], 'hmgcoa.m':[1840,1510,0,22], 'acac.m':[2135,1480,0,22],
    'bhb.m':[2220,1720,0,22], 'acac.c':[2335,1590,0,22], 'bhb.c':[2450,1850,0,22],
    'acac.b':[2440,2050,0,22], 'bhb.b':[2605,2100,0,22], 'acetone.m':[1940,1735,0,24],
  }:{
    'acac.m':[1490,1140,0,28], 'bhb.m':[1640,1290,0,24], 'aacoa.m':[1370,1130,0,-23],
    'acac.c':[1545,1385,0,24], 'bhb.c':[1810,1390,0,24],
    'acac.b':[1540,1610,0,24], 'bhb.b':[1850,1610,0,24],
  });
  const rows=[
    ['bdh','D-β-Hydroxybutyrate dehydrogenase','m',shared,'acac.m','bhb.m','acac:-1 nadh:-1 bhb:1 nad:1',{reverse:true,short:'BDH1'}],
    ['acacM','Acetoacetate movement','q',transport,'acac.m','acac.c','acac.m:-1 acac.c:1',{reverse:true}],
    ['bhbM','Hydroxybutyrate movement','q',transport,'bhb.m','bhb.c','bhb.m:-1 bhb.c:1',{reverse:true}],
    ['acacBlood','Acetoacetate transport','pm',transport,'acac.c','acac.b','acac.c:-1 h.c:-1 acac.b:1 h.b:1',{reverse:true}],
    ['bhbBlood','Hydroxybutyrate transport','pm',transport,'bhb.c','bhb.b','bhb.c:-1 h.c:-1 bhb.b:1 h.b:1',{reverse:true}],
  ];
  if (synthesis) rows.unshift(
    ['thioKet','Acetyl-CoA acetyltransferase',location,ana,'accoa.m','aacoa.m','accoa:-2 aacoa:1 coa:1',{short:'Mitochondrial thiolase'}],
    ['hmg2','Mitochondrial HMG-CoA synthase',location,ana,'aacoa.m','hmgcoa.m','aacoa:-1 accoa:-1 hmgcoa:1 coa:1',{short:'HMGCS2'}],
    ['hmgcl','HMG-CoA lyase',location,cat,'hmgcoa.m','acac.m','hmgcoa:-1 acac:1 accoa:1'],
    ['acetoneBranch','Acetoacetate decarboxylation',location,cat,'acac.m','acetone.m','acac:-1 acetone:1 co2:1',{description:'Acetone forms by spontaneous decarboxylation.'}],
  );
  else rows.push(
    ['scot','Succinyl-CoA:acetoacetate CoA-transferase',location,cat,'acac.m','aacoa.m',
      'acac:-1 succoa:-1 aacoa:1 suc:1',{short:'SCOT',description:'Transfers CoA from succinyl-CoA during extrahepatic ketone utilization.'}],
    ['thiolysisKet','Acetoacetyl-CoA thiolase',location,cat,'aacoa.m','accoa.m','aacoa:-1 coa:-1 accoa:2'],
  );
  roads(view,rows,note);
  if (synthesis) pathway(view,'ketogenesis','Ketone body synthesis','accoa.m','bhb.b',
    {thioKet:1,hmg2:1,hmgcl:1,bdh:1,bhbM:1,bhbBlood:1},
    {tone:ana,region:'Mitochondrion to blood',landmark:[2140,1930,'KETONE EXPORT']});
  else pathway(view,'ketolysis','Ketone body utilization','bhb.b','accoa.m',
    {bhbBlood:-1,bhbM:-1,bdh:-1,scot:1,thiolysisKet:1},
    {tone:cat,region:'Blood to mitochondrial matrix'});
}

export function betaOxidation(view,{location='m',coordinates}={}) {
  const mito=location==='m';
  const ids=['palmcoa','enoyl16','ohacyl16','ketoacyl16','myrcoa','accoa'];
  const markers=coordinates || [[2940,1970],[3040,2230],[2790,2350],[2515,2280],[2360,2065]];
  place(view,Object.fromEntries(ids.slice(0,5).map((id,i)=>[id+'.'+location,[...markers[i],0,(i%2?26:-26),'middle',i===0]])));
  const pool=id=>id+'.'+location;
  const prefix=mito?'beta':'perox';
  const thiolaseBranches = !mito && view.geography.nodes[pool('accoa')]
    ? {junction:[(markers[3][0]+markers[4][0])/2,(markers[3][1]+markers[4][1])/2],outs:[pool('accoa')]}
    : {};

  roads(view,[
    [prefix+'Dehydrogenase',mito?'Acyl-CoA dehydrogenase':'Acyl-CoA oxidase',location,cat,pool('palmcoa'),pool('enoyl16'),
      mito?'palmcoa:-1 etf:-1 enoyl16:1 etfh2:1':'palmcoa:-1 o2:-1 enoyl16:1 peroxide:1',
      {boundStates:flavins,description:mito?'Electrons pass to ETF through enzyme-bound FAD.':'Electrons pass from enzyme-bound FAD to oxygen, forming hydrogen peroxide.'}],
    [prefix+'Hydratase','Enoyl-CoA hydratase',location,cat,pool('enoyl16'),pool('ohacyl16'),'enoyl16:-1 ohacyl16:1 h2o:-1'],
    [prefix+'Hydroxy','3-Hydroxyacyl-CoA dehydrogenase',location,cat,pool('ohacyl16'),pool('ketoacyl16'),
      'ohacyl16:-1 nad:-1 ketoacyl16:1 nadh:1',{short:'3-Hydroxyacyl-CoA DH'}],
    [prefix+'Thiolase','3-Ketoacyl-CoA thiolase',location,cat,pool('ketoacyl16'),pool('myrcoa'),
      'ketoacyl16:-1 coa:-1 myrcoa:1 accoa:1',{...thiolaseBranches,pairs:[[pool('ketoacyl16'),pool('myrcoa')],[pool('ketoacyl16'),pool('accoa')]]}],
    ...(mito?[['betaRemainder','β-Oxidation · remaining six rounds','m',cat,'myrcoa.m','accoa.m',
      'myrcoa:-1 coa:-6 nad:-6 etf:-6 accoa:7 nadh:6 etfh2:6',{
        short:'6 more β-oxidation rounds',detail:true,bend:70,
        description:'Sums all four steps for the remaining six rounds, taking C₁₄ through C₁₂, C₁₀, C₈, C₆, and C₄ to acetyl-CoA.',
        boundStates:flavins.map(state=>({...state,n:state.n*6})),
      }]]:[]),
    ...(!mito?[[prefix+'Catalase','Catalase',location,cat,pool('peroxide'),pool('o2'),'peroxide:-2 o2:1 h2o:2']]:[]).filter(([, , , ,a,b])=>view.geography.nodes[a] && view.geography.nodes[b]),
  ],'S17 pp. 14–31, 43–45');
  if (mito) {
    place(view,view.id==='liver'?{
      'palmcar.c':[1610,2395,0,26], 'palmcar.i':[1760,2380,0,32], 'palmcar.m':[1920,2180,0,-26],
    }:{
      'palmcar.c':[970,1450,0,-28], 'palmcar.i':[1040,1450,0,-26], 'palmcar.m':[1190,1460,0,-26],
    });
    roads(view,[
      ['cpt1','Carnitine palmitoyltransferase I','c',transport,'palmcoa.c','palmcar.c',
        'palmcoa:-1 carnitine:-1 palmcar:1 coa:1',{short:'CPT I',regulation:[{regulator:'Malonyl-CoA',effect:'Inhibition',mechanism:'Metabolite regulation',description:'Malonyl-CoA inhibits CPT I and limits long-chain fatty acid entry into mitochondria.'}]}],
      ['carnOuter','Outer membrane acylcarnitine passage','i',transport,'palmcar.c','palmcar.i','palmcar.c:-1 palmcar.i:1'],
      ['cact','Carnitine / acylcarnitine translocase','q',transport,'palmcar.i','palmcar.m',
        'palmcar.i:-1 carnitine.m:-1 palmcar.m:1 carnitine.i:1',{short:'CACT'}],
      ['cpt2','Carnitine palmitoyltransferase II','m',transport,'palmcar.m','palmcoa.m',
        'palmcar:-1 coa:-1 palmcoa:1 carnitine:1',{short:'CPT II'}],
      ['carnReturn','Outer membrane carnitine return','i',transport,'carnitine.i','carnitine.c',
        'carnitine.i:-1 carnitine.c:1'],
    ].filter(([, , , ,a,b])=>view.geography.nodes[a] && view.geography.nodes[b]),'S17 pp. 14–20 · Carnitine relay');
  }
  pathway(view,prefix,mito?'Mitochondrial β-oxidation':'Peroxisomal β-oxidation',pool('palmcoa'),pool(mito?'accoa':'myrcoa'),
    {[prefix+'Dehydrogenase']:1,[prefix+'Hydratase']:1,[prefix+'Hydroxy']:1,[prefix+'Thiolase']:1,...(mito?{betaRemainder:1}:{})},{
      tone:cat,region:mito?'Mitochondrial matrix':'Peroxisome',
      note:mito?'Palmitoyl-CoA yields eight acetyl-CoA over seven rounds. The map expands the first round and groups the remaining six.':
        'One round shortens the representative C₁₆ acyl-CoA to C₁₄. Electrons pass to oxygen, forming hydrogen peroxide.',
    });
}

export function sterols(view) {
  place(view,{
    'aacoa.c':[330,2025], 'hmgcoa.c':[110,2120], 'mevalonate.c':[-125,2210,0,30,'middle',true],
    'mv5p.c':[-130,2390,0,26], 'mv5pp.c':[90,2425,0,26], 'ipp.c':[335,2360,0,26],
    'dmapp.c':[510,2270,0,28], 'gpp.c':[670,2380,0,28],
    'fpp.c':[860,2375,0,28], 'squalene.c':[1070,2440,0,27],
    'oxidosqualene.c':[1340,2460,0,28], 'lanosterol.c':[1630,2455,0,27,'middle',true],
  });
  roads(view,[
    ['thioSterol','Cytosolic acetyl-CoA acetyltransferase','c',ana,'accoa.c','aacoa.c','accoa:-2 aacoa:1 coa:1',{short:'Thiolase'}],
    ['hmg1','Cytosolic HMG-CoA synthase','c',ana,'aacoa.c','hmgcoa.c','aacoa:-1 accoa:-1 hmgcoa:1 coa:1',{short:'HMGCS1'}],
    ['hmgcr','HMG-CoA reductase','c',ana,'hmgcoa.c','mevalonate.c','hmgcoa:-1 nadph:-2 mevalonate:1 coa:1 nadp:2',
      {description:'ER-associated HMG-CoA reductase commits the sterol pathway through formation of mevalonate.'}],
    ['mvk','Mevalonate kinase','c',ana,'mevalonate.c','mv5p.c','mevalonate:-1 atp:-1 mv5p:1 adp:1'],
    ['pmvk','Phosphomevalonate kinase','c',ana,'mv5p.c','mv5pp.c','mv5p:-1 atp:-1 mv5pp:1 adp:1'],
    ['mvd','Mevalonate diphosphate decarboxylase','c',ana,'mv5pp.c','ipp.c','mv5pp:-1 atp:-1 ipp:1 adp:1 co2:1 pi:1',{short:'Mevalonate-PP decarboxylase'}],
    ['idi','Isopentenyl diphosphate isomerase','c',shared,'ipp.c','dmapp.c','ipp:-1 dmapp:1',{reverse:true,short:'IPP isomerase'}],
    ['gpps','Geranyl diphosphate formation','c',ana,'dmapp.c','gpp.c','dmapp:-1 ipp:-1 gpp:1 ppi:1'],
    ['fpps','Farnesyl diphosphate synthase','c',ana,'gpp.c','fpp.c','gpp:-1 ipp:-1 fpp:1 ppi:1'],
    ['sqs','Squalene synthase','c',ana,'fpp.c','squalene.c','fpp:-2 nadph:-1 squalene:1 ppi:2 nadp:1'],
    ['sqle','Squalene monooxygenase','c',ana,'squalene.c','oxidosqualene.c','squalene:-1 o2:-1 nadph:-1 oxidosqualene:1 nadp:1'],
    ['lss','Lanosterol synthase','c',ana,'oxidosqualene.c','lanosterol.c','oxidosqualene:-1 lanosterol:1'],
  ],'S21 pp. 45–73 · Mevalonate and sterol biosynthesis');
  pathway(view,'sterols','Mevalonate to lanosterol','mevalonate.c','lanosterol.c',
    {mvk:6,pmvk:6,mvd:6,idi:2,gpps:2,fpps:2,sqs:1,sqle:1,lss:1},
    {tone:ana,landmark:[565,2570,'STEROL BIOSYNTHESIS'],note:'The drawn sequence covers activated isoprenes and cyclization to lanosterol, a cholesterol precursor.'});
}

for (const [id,name,formula,charge] of [
  ['choline','Choline','C5H14NO',1],
  ['stearcoa','Stearoyl-CoA','C39H66N7O17P3S',-4],
  ['oleoylcoa','Oleoyl-CoA','C39H64N7O17P3S',-4],
  ['sterol29triene','4,4-Dimethylcholesta-8,14,24-trienol','C29H46O',0],
  ['demethyllanosterol','14-Demethyllanosterol','C29H48O',0],
  ['methylzymosterol','4α-Methylzymosterol','C28H46O',0],
  ['zymosterol','Zymosterol','C27H44O',0],
  ['dehydrolathosterol','24-Dehydrolathosterol','C27H44O',0],
  ['dehydrodesmosterol','7-Dehydrodesmosterol','C27H42O',0],
  ['desmosterol','Desmosterol','C27H44O',0],
  ['hydroxycholesterol','7α-Hydroxycholesterol','C27H46O2',0],
  ['cholesterylPalm','Cholesteryl palmitate','C43H76O2',0],
]) additionalChemicals[id]={id,name,formula,charge,color:'lipid',aliases:''};
additionalChemicals.formate={id:'formate',name:'Formate',formula:'CHO2',charge:-1,color:'intermediate',aliases:''};

export function lipidExtensions(view) {
  place(view,{
    'choline.c':[-1080,1415,0,-27],
    'phosphocholine.c':[-850,1460,0,-27], 'cdpcholine.c':[-695,1600,0,-27],
    'pc16.c':[-635,1770,0,-24,'middle',true,'Phosphatidylcholine'],
    'stearcoa.c':[1790,2500,0,-27], 'oleoylcoa.c':[1990,2525,0,-27],
    'sterol29triene.c':[1890,2486,0,28,'middle',false,'C₂₉ trienol'],
    'demethyllanosterol.c':[2130,2490,0,-29,'middle',false,'14-Demethyllanosterol'],
    'methylzymosterol.c':[2350,2495,0,29,'middle',false,'Methylzymosterol'],
    'zymosterol.c':[2580,2520,0,-27], 'dehydrolathosterol.c':[2820,2545,0,28],
    'dehydrodesmosterol.c':[3070,2500,0,-28], 'desmosterol.c':[3300,2480,0,27],
    'cholesterol.c':[3560,2420,0,-27,'middle',true], 'hydroxycholesterol.c':[3790,2300,0,27],
    'cholesterylPalm.c':[3790,2460,0,28], 'cholesterylPalm.b':[4230,2520,0,29,'middle',true,'VLDL sterol cargo'],
  });
  roads(view,[
    ['chka','Choline kinase','c',ana,'choline.c','phosphocholine.c','choline:-1 atp:-1 phosphocholine:1 adp:1'],
    ['pcyt1','CTP:phosphocholine cytidylyltransferase','c',ana,'phosphocholine.c','cdpcholine.c',
      'phosphocholine:-1 ctp:-1 cdpcholine:1 ppi:1',{short:'CTP:phosphocholine transferase'}],
    ['chpt','Choline phosphotransferase','c',ana,'cdpcholine.c','pc16.c','cdpcholine:-1 dag:-1 pc16:1 cmp:1',
      {short:'Choline phosphotransferase'}],
    ['elovl','ER elongation · C₁₆ to C₁₈','c',ana,'palmcoa.c','stearcoa.c',
      'palmcoa:-1 malcoa:-1 nadph:-2 stearcoa:1 coa:1 co2:1 nadp:2',
      {short:'C₁₆ → C₁₈ elongation',description:'Net elongase cycle in the ER-linked cytosolic acyl-CoA pool. Includes condensation, reduction, dehydration and reduction.'}],
    ['scd','Stearoyl-CoA desaturase','c',ana,'stearcoa.c','oleoylcoa.c',
      'stearcoa:-1 nadh:-1 o2:-1 oleoylcoa:1 nad:1',
      {short:'SCD · Δ9 desaturation',description:'Receives reducing equivalents from the cytochrome b₅ electron transfer system.'}],
    ['cyp51','Lanosterol 14α-demethylase','c',ana,'lanosterol.c','sterol29triene.c',
      'lanosterol:-1 nadph:-3 o2:-3 sterol29triene:1 formate:1 nadp:3',
      {short:'CYP51A1',url:'https://bigg.ucsd.edu/models/Recon3D/reactions/LNS14DMr'}],
    ['tm7sf2','Sterol Δ14-reductase','c',ana,'sterol29triene.c','demethyllanosterol.c',
      'sterol29triene:-1 nadph:-1 demethyllanosterol:1 nadp:1',{short:'TM7SF2'}],
    ['c4demethyl1','Sterol C₄ demethylation · first round','c',ana,'demethyllanosterol.c','methylzymosterol.c',
      'demethyllanosterol:-1 nadph:-4 nad:-1 o2:-3 methylzymosterol:1 nadp:4 nadh:1 co2:1',
      {short:'First C₄ demethylation',description:'Summed oxidation, decarboxylation, and reduction performed by the sterol C₄ demethylation complex.'}],
    ['c4demethyl2','Sterol C₄ demethylation · second round','c',ana,'methylzymosterol.c','zymosterol.c',
      'methylzymosterol:-1 nadph:-4 nad:-1 o2:-3 zymosterol:1 nadp:4 nadh:1 co2:1',{short:'Second C₄ demethylation'}],
    ['ebp','Sterol Δ8–Δ7 isomerase','c',shared,'zymosterol.c','dehydrolathosterol.c',
      'zymosterol:-1 dehydrolathosterol:1',{short:'EBP',reverse:true}],
    ['sc5d','Sterol C₅ desaturase','c',ana,'dehydrolathosterol.c','dehydrodesmosterol.c',
      'dehydrolathosterol:-1 nadh:-1 o2:-1 dehydrodesmosterol:1 nad:1',{short:'SC5D'}],
    ['dhcr7','7-Dehydrocholesterol reductase','c',ana,'dehydrodesmosterol.c','desmosterol.c',
      'dehydrodesmosterol:-1 nadph:-1 desmosterol:1 nadp:1',{short:'DHCR7'}],
    ['dhcr24','Desmosterol reductase','c',ana,'desmosterol.c','cholesterol.c',
      'desmosterol:-1 nadph:-1 cholesterol:1 nadp:1',{short:'DHCR24',url:'https://reactome.org/content/detail/R-HSA-196417'}],
    ['cyp7a1','Cholesterol 7α-hydroxylase','c',ana,'cholesterol.c','hydroxycholesterol.c',
      'cholesterol:-1 nadph:-1 o2:-1 hydroxycholesterol:1 nadp:1',{short:'CYP7A1 · bile acid entry'}],
    ['soat','Sterol O-acyltransferase','c',ana,'cholesterol.c','cholesterylPalm.c',
      'cholesterol:-1 palmcoa:-1 cholesterylPalm:1 coa:1',{short:'SOAT · cholesteryl ester'}],
    ['sterolVLDL','VLDL cholesteryl ester export','pm',transport,'cholesterylPalm.c','cholesterylPalm.b',
      'cholesterylPalm.c:-1 cholesterylPalm.b:1',{short:'VLDL cargo',description:'Boundary step for cholesteryl ester cargo packaged into VLDL, shown as cargo translocation.'}],
  ],'S21 pp. 36–43, 45–75; Reactome R-HSA-191273 · Bloch sequence');
  pathway(view,'cholesterol','Lanosterol to cholesterol','lanosterol.c','cholesterol.c',
    {cyp51:1,tm7sf2:1,c4demethyl1:1,c4demethyl2:1,ebp:1,sc5d:1,dhcr7:1,dhcr24:1},
    {tone:ana,region:'ER-facing sterol metabolism',note:'The Bloch sequence uses terminal reduction of desmosterol to produce cholesterol.'});
  pathway(view,'phosphatidylcholine','Phosphatidylcholine synthesis','choline.c','pc16.c',
    {chka:1,pcyt1:1,chpt:1},{tone:ana,region:'Cytosol and ER membrane'});
}

export function peroxisomalLiver(view) {
  outline(view,'peroxisome','M 3160 1710 C 3300 1630 3560 1665 3710 1755 C 3930 1880 3880 2125 3710 2236 C 3540 2347 3223 2277 3120 2100 C 3030 1940 3010 1820 3160 1710 Z');
  region(view,'g',[3030,1640,3900,2310],'PEROXISOME',3470,1790,'region perox-region');
  place(view,{'peroxide.g':[3500,1890,0,-25],'o2.g':[3710,1915,0,25],'accoa.g':[3600,2190,0,25]});
  betaOxidation(view,{location:'g',coordinates:[[3130,1880],[3255,1980],[3390,2080],[3545,2125],[3750,2100]]});
  roads(view,[['peroxImport','Peroxisomal acyl delivery','g',transport,'palmcoa.c','palmcoa.g',
    'palmcoa.c:-1 palmcoa.g:1',{detail:true,uncertain:true,description:'The geometric corridor reserves acyl delivery by peroxisomal ABC transporters. The transport and reactivation chemistry is context-dependent.'}]],
    'S17 pp. 43–45');

}

for (const [id,name,formula] of [
  ['c12cis3','cis-3-Dodecenoyl-CoA','C33H52N7O17P3S'],
  ['c12trans2','trans-2-Dodecenoyl-CoA','C33H52N7O17P3S'],
  ['c10dien','2-trans,4-cis-Decadienoyl-CoA','C31H46N7O17P3S'],
  ['c10trans3','trans-3-Decenoyl-CoA','C31H48N7O17P3S'],
  ['c10trans2','trans-2-Decenoyl-CoA','C31H48N7O17P3S'],
]) additionalChemicals[id]={id,name,formula,charge:-4,color:'lipid',aliases:''};

export function unsaturatedOxidation(view) {
  place(view,{
    'c12cis3.m':[2140,2100,0,-24], 'c12trans2.m':[2340,2160,0,-24],
    'c10dien.m':[1870,2300,0,26], 'c10trans3.m':[2180,2320,0,27], 'c10trans2.m':[2450,2370,0,28],
  });
  roads(view,[
    ['eciMono','Enoyl-CoA isomerase · monounsaturated branch','m',cat,'c12cis3.m','c12trans2.m','c12cis3:-1 c12trans2:1',{short:'Δ³,Δ²-enoyl-CoA isomerase'}],
    ['decr','2,4-Dienoyl-CoA reductase','m',cat,'c10dien.m','c10trans3.m','c10dien:-1 nadph:-1 c10trans3:1 nadp:1',
      {short:'Dienoyl-CoA reductase'}],
    ['eciPoly','Enoyl-CoA isomerase · polyunsaturated branch','m',cat,'c10trans3.m','c10trans2.m','c10trans3:-1 c10trans2:1',{short:'Δ³,Δ²-enoyl-CoA isomerase'}],
  ],'S17 pp. 33–35 · Unsaturated fatty-acid oxidation');
  pathway(view,'unsaturatedMono','Monounsaturated β-oxidation · isomerization','c12cis3.m','c12trans2.m',{eciMono:1},{
    tone:cat,region:'Mitochondrial matrix',note:'The isomerase supplies the trans-2 enoyl-CoA required by the hydratase. This round bypasses acyl-CoA dehydrogenase.',
  });
  pathway(view,'unsaturatedPoly','Polyunsaturated β-oxidation · auxiliary steps','c10dien.m','c10trans2.m',{decr:1,eciPoly:1},{
    tone:cat,region:'Mitochondrial matrix',note:'An NADPH-dependent reductase and enoyl-CoA isomerase prepare the representative diene intermediate to resume β-oxidation.',
  });
}

export function hepaticLipoproteins(view) {
  const source = 'S21 pp. 53–64; S23 pp. 5–23 · Lipoprotein cargo';
  const clearance = 'https://reactome.org/content/detail/R-HSA-8964043';
  outline(view,'er','M 4060 1995 C 4170 1946 4325 1975 4350 2040 C 4382 2125 4238 2205 4130 2178 C 4026 2153 3990 2030 4060 1995 Z');
  region(view,'ly',[4050,1980,4345,2190],'LYSOSOME',4245,2195);
  place(view,{
    'cholesterylPalm.ldl':[4645,1940,0,-26,'end',true,'LDL sterol cargo'],
    'cholesterylPalm.cm':[4630,2060,0,29,'end',true,'Remnant sterol cargo'],
    'cholesterylPalm.hdl':[4560,2314,0,33,'end',true,'HDL sterol cargo'],
    'cholesterylPalm.ly':[4288,2040,0,-27], 'cholesterol.ly':[4100,2087,0,25],
  });
  roads(view,[
    ['ldlr','LDL receptor uptake','pm',transport,'cholesterylPalm.ldl','cholesterylPalm.ly',
      'cholesterylPalm.ldl:-1 cholesterylPalm.ly:1',{detail:true,short:'LDLR · LDL uptake',url:clearance,
        description:'Follows LDL cholesteryl ester cargo through receptor-mediated endocytosis and delivery to the late endosome or lysosome. LDL receptors recycle to the surface.'}],
    ['remnant','ApoE-dependent chylomicron remnant uptake','pm',transport,'cholesterylPalm.cm','cholesterylPalm.ly',
      'cholesterylPalm.cm:-1 cholesterylPalm.ly:1',{detail:true,short:'Remnant uptake',url:clearance,
        description:'Follows the ester cargo of an apoE-bearing chylomicron remnant. Intestinal chylomicron production and intravascular lipolysis precede this hepatic uptake.'}],
    ['lipa','Lysosomal acid lipase','ly',cat,'cholesterylPalm.ly','cholesterol.ly',
      'cholesterylPalm:-1 cholesterol:1 fatty:1',{detail:true,short:'LAL',url:clearance}],
    ['npc','NPC-dependent lysosomal cholesterol export','ly',transport,'cholesterol.ly','cholesterol.c',
      'cholesterol.ly:-1 cholesterol.c:1',{detail:true,short:'NPC2 → NPC1',bend:-55,url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC2780767/',
        description:'Follows lysosomal cholesterol mobilization through NPC2 and NPC1 to the hepatic cholesterol pool. Downstream membrane-to-membrane trafficking is grouped.'}],
    ['srbi','Selective uptake of HDL cholesteryl esters','pm',transport,'cholesterylPalm.hdl','cholesterylPalm.c',
      'cholesterylPalm.hdl:-1 cholesterylPalm.c:1',{detail:true,short:'SR-BI',bend:40,url:'https://pubmed.ncbi.nlm.nih.gov/12809509/',
        description:'SR-BI transfers cholesteryl ester cargo to the hepatocyte while the HDL particle can remain in circulation.'}],
    ['ceh','Neutral cholesteryl ester hydrolysis','c',cat,'cholesterylPalm.c','cholesterol.c',
      'cholesterylPalm:-1 cholesterol:1 fatty:1',{detail:true,short:'Neutral ester hydrolase',bend:48,url:clearance}],
  ],source);
  pathway(view,'ldlClearance','Hepatic LDL cholesterol uptake','cholesterylPalm.ldl','cholesterol.c',
    {ldlr:1,lipa:1,npc:1},{region:'Blood-facing membrane, lysosome and cytosol',
      note:'One representative cholesteryl ester tracks the cholesterol cargo. LDL formation and remodeling in plasma are separate steps.'});
  pathway(view,'remnantClearance','Hepatic chylomicron remnant uptake','cholesterylPalm.cm','cholesterol.c',
    {remnant:1,lipa:1,npc:1},{region:'Blood-facing membrane, lysosome and cytosol',
      note:'ApoE mediates clearance of the remnant from blood after adipose or muscle lipoprotein lipase has removed part of its triacylglycerol cargo.'});
  pathway(view,'hdlReturn','Hepatic uptake of HDL sterol cargo','cholesterylPalm.hdl','cholesterol.c',
    {srbi:1,ceh:1},{region:'Blood-facing membrane and cytosol',
      note:'Selective cargo delivery is the hepatic leg of reverse cholesterol transport.'});
}
