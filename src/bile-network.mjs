import { additionalChemicals } from './chemistry.mjs';
import { place, roads, pathway, smoothCorridor } from './network.mjs';

const source = 'S21 pp. 67–75 · Classic human bile acid pathway';
const url = 'https://reactome.org/content/detail/R-HSA-193368';
const [ana, cat, tr] = ['ana', 'cat', 'transport'];

for (const [id, name, formula, charge] of [
  ['chol7one','7α-Hydroxycholest-4-en-3-one','C27H44O2',0],
  ['chol712one','7α,12α-Dihydroxycholest-4-en-3-one','C27H44O3',0],
  ['bile7ketone','7α-Hydroxy-5β-cholestan-3-one','C27H46O2',0],
  ['bile712ketone','7α,12α-Dihydroxy-5β-cholestan-3-one','C27H46O3',0],
  ['bile7diol','5β-Cholestane-3α,7α-diol','C27H48O2',0],
  ['bile712triol','5β-Cholestane-3α,7α,12α-triol','C27H48O3',0],
  ['dhca','Dihydroxycholestanoate','C27H45O4',-1],
  ['thca','Trihydroxycholestanoate','C27H45O5',-1],
  ['dhcaCoa','Dihydroxycholestanoyl-CoA','C48H76N7O19P3S',-4],
  ['thcaCoa','Trihydroxycholestanoyl-CoA','C48H76N7O20P3S',-4],
  ['dhcaEnoyl','Dihydroxycholestenoyl-CoA','C48H74N7O19P3S',-4],
  ['thcaEnoyl','Trihydroxycholestenoyl-CoA','C48H74N7O20P3S',-4],
  ['cdcaCoa','Chenodeoxycholoyl-CoA','C45H70N7O19P3S',-4],
  ['cholateCoa','Choloyl-CoA','C45H70N7O20P3S',-4],
  ['glycdca','Glycochenodeoxycholate','C26H42NO5',-1],
  ['glycholate','Glycocholate','C26H42NO6',-1],
  ['taucdca','Taurochenodeoxycholate','C26H44NO6S',-1],
  ['taucholate','Taurocholate','C26H44NO7S',-1],
]) additionalChemicals[id] = { id, name, formula, charge, color:'lipid', aliases:'' };

additionalChemicals.taurine = { id:'taurine', name:'Taurine', formula:'C2H7NO3S', charge:0, color:'amino', aliases:'' };

export function bileAcids(view) {
  place(view,{
    'hydroxycholesterol.c':[3770,2410,0,28],
    'chol7one.c':[3960,2350,0,25],
    'chol712one.c':[4150,2280,0,25],
  });
  roads(view,[
    ['hsd3b7','7α-Hydroxysterol dehydrogenase','c',ana,'hydroxycholesterol.c','chol7one.c',
      'hydroxycholesterol:-1 nad:-1 chol7one:1 nadh:1',{short:'HSD3B7',url}],
    ['cyp8b1','Sterol 12α-hydroxylase','c',ana,'chol7one.c','chol712one.c',
      'chol7one:-1 nadph:-1 o2:-1 chol712one:1 nadp:1',{short:'CYP8B1',url}],
  ],source);

  branch(view,{
    id:'cholate', ketone:'bile712ketone', triol:'bile712triol', acid:'thca', acyl:'thcaCoa',
    enoyl:'thcaEnoyl', product:'cholateCoa', gly:'glycholate', tau:'taucholate',
    entry:'chol712one', name:'Cholate',
    points:[[4080,2145],[3970,2100],[2950,2128],[3010,1990],[3090,1919],[3080,1808],
      [3165,1790],[3310,1767],[3440,1775],[3550,1815],[3670,1780],[3780,1740],[4575,1700]],
  });
  branch(view,{
    id:'cdca', ketone:'bile7ketone', triol:'bile7diol', acid:'dhca', acyl:'dhcaCoa',
    enoyl:'dhcaEnoyl', product:'cdcaCoa', gly:'glycdca', tau:'taucdca',
    entry:'chol7one', name:'Chenodeoxycholate',
    points:[[3810,2250],[3280,2270],[2940,2250],[3070,2170],[3130,2130],[3120,1985],
      [3260,1930],[3390,1890],[3530,1952],[3650,1998],[3720,1940],[3880,1885],[4575,1830]],
  });
}

function branch(view, branch) {
  const {id, ketone, triol, acid, acyl, enoyl, product, gly, tau, entry, name, points} = branch;
  const [ring, alcohol, matrixIn, matrixOut, acidCyt, acylCyt, acylPerox,
    enoylPerox, productPerox, glyPerox, tauPerox, cytosol, boundary] = points;
  place(view,{
    [ketone+'.c']:ring, [triol+'.c']:alcohol, [triol+'.m']:matrixIn, [acid+'.m']:matrixOut,
    [acid+'.c']:acidCyt, [acyl+'.c']:acylCyt, [acyl+'.g']:acylPerox, [enoyl+'.g']:enoylPerox,
    [product+'.g']:productPerox, [gly+'.g']:glyPerox, [tau+'.g']:tauPerox,
    [gly+'.c']:cytosol, [tau+'.c']:[cytosol[0]+50,cytosol[1]-70],
    [gly+'.bl']:[...boundary,0,26,'middle',false],
    [tau+'.bl']:[boundary[0]+55,boundary[1]-86,0,-25,'middle',false],
  });
  const step = key => id+key;
  const handoff = {detail:true,description:'This lane tracks a change of compartment. The map leaves the molecular transport mechanism unresolved.',url};
  const detail = {detail:true,url};
  roads(view,[
    [step('r1'),'Δ⁴-3-Oxosteroid 5β-reductase','c',ana,entry+'.c',ketone+'.c',
      `${entry}:-1 nadph:-1 ${ketone}:1 nadp:1`,{...detail,short:'AKR1D1'}],
    [step('r2'),'3α-Hydroxysteroid dehydrogenase','c',ana,ketone+'.c',triol+'.c',
      `${ketone}:-1 nadph:-1 ${triol}:1 nadp:1`,{...detail,short:'AKR1C4'}],
    [step('mitoIn'),'Bile alcohol delivery to the matrix','m',tr,triol+'.c',triol+'.m',
      `${triol}.c:-1 ${triol}.m:1`,{...handoff,bend:-65}],
    [step('cyp27'),'Sterol 27-hydroxylase · side-chain oxidation','m',ana,triol+'.m',acid+'.m',
      `${triol}:-1 nadph:-3 o2:-3 ${acid}:1 nadp:3`,
      {...detail,short:'CYP27A1',description:'Net of three CYP27A1 turnovers through the C₂₇ alcohol and aldehyde.',url:'https://pubmed.ncbi.nlm.nih.gov/1708392/'}],
    [step('mitoOut'),'Bile acid precursor delivery to the cytosol','m',tr,acid+'.m',acid+'.c',
      `${acid}.m:-1 ${acid}.c:1`,handoff],
    [step('activate'),'Bile acid CoA ligase','c',ana,acid+'.c',acyl+'.c',
      `${acid}:-1 coa:-1 atp:-1 ${acyl}:1 amp:1 ppi:1`,{...detail,short:'SLC27A5'}],
    [step('peroxIn'),'Peroxisomal bile acid precursor delivery','g',tr,acyl+'.c',acyl+'.g',
      `${acyl}.c:-1 ${acyl}.g:1`,{...handoff,uncertain:true,
        description:'The corridor tracks acyl precursor delivery into the peroxisome. The coupling and reactivation terms are unresolved here.'}],
    [step('acox'),'Bile acyl-CoA epimerization and oxidation','g',cat,acyl+'.g',enoyl+'.g',
      `${acyl}:-1 o2:-1 ${enoyl}:1 peroxide:1`,
      {...detail,short:'AMACR · ACOX2',description:'AMACR generates the 25S substrate oxidized by ACOX2. The enzyme-bound FADH₂ transfers reducing equivalents to oxygen.'}],
    [step('shorten'),'Bile acyl-CoA chain shortening','g',cat,enoyl+'.g',product+'.g',
      `${enoyl}:-1 nad:-1 coa:-1 ${product}:1 nadh:1 prcoa:1`,
      {...detail,short:'HSD17B4 · SCPx',description:'Combined hydration, oxidation and thiolysis remove three carbons as propionyl-CoA.'}],
    [step('gly'),'Bile acid CoA:amino acid N-acyltransferase · glycine','g',ana,product+'.g',gly+'.g',
      `${product}:-1 gly:-1 ${gly}:1 coa:1`,{...detail,short:'BAAT · glycine'}],
    [step('tau'),'Bile acid CoA:amino acid N-acyltransferase · taurine','g',ana,product+'.g',tau+'.g',
      `${product}:-1 taurine:-1 ${tau}:1 coa:1`,{...detail,short:'BAAT · taurine'}],
    [step('glyCyt'),'Glycine-conjugated bile salt delivery to the cytosol','g',tr,gly+'.g',gly+'.c',
      `${gly}.g:-1 ${gly}.c:1`,handoff],
    [step('tauCyt'),'Taurine-conjugated bile salt delivery to the cytosol','g',tr,tau+'.g',tau+'.c',
      `${tau}.g:-1 ${tau}.c:1`,handoff],
    [step('glyOut'),'Bile salt export pump · glycine conjugate','pm',tr,gly+'.c',gly+'.bl',
      `${gly}.c:-1 atp.c:-1 h2o.c:-1 ${gly}.bl:1 adp.c:1 pi.c:1 h.c:1`,
      {...detail,short:'ABCB11',solvent:false,url:'https://pubmed.ncbi.nlm.nih.gov/12404240/'}],
    [step('tauOut'),'Bile salt export pump · taurine conjugate','pm',tr,tau+'.c',tau+'.bl',
      `${tau}.c:-1 atp.c:-1 h2o.c:-1 ${tau}.bl:1 adp.c:1 pi.c:1 h.c:1`,
      {...detail,short:'ABCB11',solvent:false,url:'https://pubmed.ncbi.nlm.nih.gov/12404240/'}],
  ],source);
  const common = ['r1','r2','mitoIn','cyp27','mitoOut','activate','peroxIn','acox','shorten'];
  for (const [conjugate, endpoint] of [['gly',gly],['tau',tau]]) {
    pathway(view,step(conjugate+'Bile'),name+' synthesis · '+(conjugate==='gly'?'glycine':'taurine'),
      'cholesterol.c',endpoint+'.bl',{
        cyp7a1:1,hsd3b7:1,...(id==='cholate'?{cyp8b1:1}:{}),
        ...Object.fromEntries([...common,conjugate,conjugate+'Cyt',conjugate+'Out'].map(key=>[step(key),1])),
      },{
        tone:ana,region:'Cytosol, mitochondrion, peroxisome and canalicular membrane',
        note:'This branch shows conjugation and export into bile. Peroxisomal delivery is shown as a compartment handoff with unresolved coupling chemistry.',
        landmark:id==='cholate'&&conjugate==='gly'?[4055,1915,'BILE SALT SYNTHESIS']:undefined,
        summary:false,
      });
  }
  smoothCorridor(view,common.map(step));
}
