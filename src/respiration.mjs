import { additionalChemicals } from './chemistry.mjs';
import { place, roads, pathway, outline, region } from './network.mjs';

const source='S19 Oxidative Phosphorylation pp. 22–45, 57–83';
for (const [id,name,charge] of [['cytOx','Cytochrome c (oxidized)',0],['cytRed','Cytochrome c (reduced)',-1]]) {
  additionalChemicals[id]={id,name,formula:'',charge,color:'intermediate',aliases:'cytochrome c',unit:true};
}

export function respiration(view,{hepatic=false,thermogenic=false,etf=false}={}) {
  const coords=hepatic?{
    'nadh.m':[1810,1173,0,26], 'q.q':[2000,1047,0,-28,'middle',true],
    'qh2.q':[2220,1114,0,-28], 'cytOx.i':[2460,1220,0,-28], 'cytRed.i':[2630,1047,0,-26],
    'o2.m':[2765,750,0,-24], 'h.i':[2790,942,0,-25], 'h.m':[2535,850,0,-27],
    'adp.m':[2480,701,0,-28], 'atp.m':[2510,505,0,27,'middle',true], 'atp.i':[2760,414,0,-25],
    'atp.c':[2960,498,0,29], 'pi.c':[2840,645,0,25], 'pi.m':[2620,637,0,27],
  }:{
    'nadh.m':[1760,1075,0,-23], 'q.q':[1880,1100,0,-26,'middle',true],
    'qh2.q':[2050,1040,0,-25], 'cytOx.i':[2115,902,0,26], 'cytRed.i':[2140,715,0,25],
    'o2.m':[2040,587,0,-26], 'h.i':[2125,517,0,24], 'h.m':[2020,503,0,-25],
    'adp.m':[1810,481,0,-25], 'atp.m':[1808,427,0,-25,'middle',true], 'atp.i':[1920,376,0,-25],
    'atp.c':[1940,247,0,-25], 'pi.c':[2116,248,0,-25], 'pi.m':[2050,460,0,25],
  };
  if (view.geography.nodes['atp.c']) delete coords['atp.c'];
  place(view,coords);
  const rows=[
    ['complex1','Complex I · NADH:ubiquinone oxidoreductase','q','cat','nadh.m','qh2.q',
      'nadh.m:-1 q.q:-1 h.m:-5 nad.m:1 qh2.q:1 h.i:4',
      {short:'Complex I',solvent:false,respiratory:true,junction:hepatic?[2030,1140]:[1990,1110],ins:['q.q'],
        pairs:[['nadh.m','qh2.q'],['q.q','qh2.q']]}],
    ['complex3','Complex III · Cytochrome bc₁ complex','q','cat','qh2.q','cytRed.i',
      'qh2.q:-1 cytOx.i:-2 h.m:-2 q.q:1 cytRed.i:2 h.i:4',
      {short:'Complex III · Q cycle',solvent:false,respiratory:true,bend:-35,pairs:[['qh2.q','cytRed.i'],['cytOx.i','cytRed.i']]}],
    ['complex4','Complex IV · Cytochrome c oxidase','q','cat','cytRed.i','h.i',
      'cytRed.i:-4 o2.m:-1 h.m:-8 cytOx.i:4 h2o.m:2 h.i:4',
      {short:'Complex IV',solvent:false,respiratory:true,pairs:[['cytRed.i','h.i'],['o2.m','h.i']]}],
    ['atpSynthase','Mitochondrial ATP synthase','q','ana','adp.m','atp.m',
      'adp.m:-3 pi.m:-3 h.i:-8 atp.m:3 h2o.m:3 h.m:5',
      {short:'ATP synthase',solvent:false,respiratory:true,pairs:[['adp.m','atp.m'],['h.i','atp.m']],
        description:'The mammalian c₈ ring uses eight translocated protons for three ATP. Phosphate and adenine nucleotide transport are modeled separately.'}],
    ['ant','ADP/ATP translocase','q','transport','atp.m','atp.i',
      'atp.m:-1 adp.i:-1 atp.i:1 adp.m:1',{short:'ANT',solvent:false,respiratory:true}],
    ['atpOut','Outer membrane ATP and ADP exchange','i','transport','atp.i','atp.c',
      'atp.i:-1 adp.c:-1 atp.c:1 adp.i:1',{short:'Outer membrane nucleotide exchange',solvent:false,respiratory:true,bend:20,detail:hepatic}],
    ['pic','Phosphate carrier','q','transport','pi.c','pi.m',
      'pi.c:-1 h.i:-1 pi.m:1 h.m:1',{short:'Phosphate carrier',solvent:false,respiratory:true}],
  ];
  if (etf) {
    place(view,{'etfh2.m':hepatic?[2745,1555,0,27]:[1810,1191,0,-27]});
    rows.push(['etfdh','Electron-transferring flavoprotein:ubiquinone oxidoreductase','q','cat','etfh2.m','qh2.q',
      'etfh2.m:-1 q.q:-1 etf.m:1 qh2.q:1',{short:'ETF–Q oxidoreductase',respiratory:true}]);
  }
  if (thermogenic) rows.push(['ucp1','Uncoupling protein 1','q','transport','h.i','h.m',
    'h.i:-1 h.m:1',{short:'UCP1 · proton leak',respiratory:true,description:'UCP1 dissipates the proton gradient as heat without making ATP.'}]);
  roads(view,rows,source);
  pathway(view,'respiratoryChain','Respiratory electron transport','nadh.m','h.i',
    {complex1:2,complex3:2,complex4:1},{tone:'cat',region:'Inner mitochondrial membrane',
      landmark:hepatic?[2440,570,'RESPIRATORY RIM']:[1730,250,'OXIDATIVE PHOSPHORYLATION'],
      note:'Two NADH feed oxygen reduction. Complexes I, III and IV move protons to the intermembrane space.'});
  pathway(view,'oxidativePhosphorylation','ATP synthesis and export','adp.m','atp.c',
    {atpSynthase:1,ant:3,atpOut:3},{tone:'ana',region:'Mitochondrion and cytosol',
      note:'This leg follows ATP synthesis and exchange. It requires the respiratory proton gradient and an available matrix phosphate pool.'});
  if (thermogenic) pathway(view,'thermogenesis','UCP1 proton leak','h.i','h.m',{ucp1:1},{region:'Inner mitochondrial membrane'});
}

export function hepaticShuttles(view) {
  place(view,{
    'asp.i':[2780,830,0,27], 'glu.i':[2570,899,0,-33],
    'glycerol3p.i':[1040,899,0,-23], 'dhap.i':[1100,755,0,-22],
  });
  roads(view,[
    ['aspartateCarrier','Citrin · aspartate/glutamate exchange','q','transport','asp.m','asp.i',
      'asp.m:-1 glu.i:-1 h.i:-1 asp.i:1 glu.m:1 h.m:1',
      {short:'Citrin',detail:true,pairs:[['asp.m','asp.i'],['glu.i','glu.m']],parallel:[['glu.i','glu.m',42]]}],
    ['aspOuter','Aspartate passage across outer membrane','i','transport','asp.i','asp.c','asp.i:-1 asp.c:1',{short:'Aspartate passage',detail:true}],
    ['gluOuter','Glutamate passage across outer membrane','i','transport','glu.c','glu.i','glu.c:-1 glu.i:1',{short:'Glutamate passage',detail:true,bend:28}],
    ['akgOuter','2-Oxoglutarate passage across outer membrane','i','transport','akg.i','akg.c','akg.i:-1 akg.c:1',
      {short:'α-KG passage',detail:true,bend:45}],
    ['g3pi','Glycerol-3-phosphate outer membrane passage','i','transport','glycerol3p.c','glycerol3p.i',
      'glycerol3p.c:-1 glycerol3p.i:1',{short:'Glycerol-P passage',detail:true}],
    ['gpdM','Mitochondrial glycerol-3-phosphate dehydrogenase','q','cat','glycerol3p.i','dhap.i',
      'glycerol3p.i:-1 q.q:-1 dhap.i:1 qh2.q:1',
      {short:'Mitochondrial GPD',cofactors:['FAD (enzyme-bound)'],detail:true}],
    ['dhapo','DHAP passage across outer membrane','i','transport','dhap.i','dhap.c',
      'dhap.i:-1 dhap.c:1',{short:'DHAP passage',detail:true}],
  ],source);
  pathway(view,'malateAspartate','Malate–aspartate shuttle','nadh.c','nadh.m',{
    mdhc:-1,malo:-1,malkg:-1,mdh:1,astm:1,aspartateCarrier:1,aspOuter:1,akgOuter:1,astc:1,gluOuter:1,
  },{cycle:true,region:'Cytosol and mitochondrion',
    note:'Transfers reducing equivalents using linked malate/2-oxoglutarate and aspartate/glutamate exchanges. NADH remains in its own compartment.'});
  pathway(view,'glycerolShuttle','Glycerol-3-phosphate shuttle','nadh.c','qh2.q',{gpd:1,g3pi:1,gpdM:1,dhapo:1},
    {cycle:true,region:'Cytosol and inner mitochondrial membrane',
      note:'Cytosolic NADH reduces DHAP. Mitochondrial glycerol phosphate dehydrogenase passes those electrons to the respiratory quinone pool.'});
}
