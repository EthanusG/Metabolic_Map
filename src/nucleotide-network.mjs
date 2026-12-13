import { additionalChemicals } from './chemistry.mjs';
import { place, roads, pathway } from './network.mjs';

const ana='ana', cat='cat', sh='shared';
const source='S22 pp. 38–96 · Nucleotide biosynthesis, salvage and breakdown';
const rrSource='S22 pp. 61–89 · Deoxyribonucleotides and folate';
additionalChemicals.trx={id:'trx',name:'Thioredoxin (reduced state)',formula:'H2',charge:0,color:'intermediate',aliases:'Trx reduced',unit:true};
additionalChemicals.trxox={id:'trxox',name:'Thioredoxin (disulfide state)',formula:'',charge:0,color:'intermediate',aliases:'Trx oxidized',unit:true};

export function nucleotides(view) {
  place(view,{
    'pram.c':[1660,-31,0,26], 'gar.c':[1870,-232], 'fgar.c':[2080,-339], 'fgam.c':[2290,-401],
    'air.c':[2550,-438], 'cair.c':[2810,-452], 'saicar.c':[3070,-443,0,-37,'middle',false,'SAICAR'],
    'aicar.c':[3340,-400,0,-26,'middle',true,'AICAR'], 'faicar.c':[3570,-335,0,-28,'middle',false,'FAICAR'],
    'imp.c':[3800,-248,0,-26,'middle',true], 'adenylosuc.c':[3990,-490,0,-28],
    'amp.c':[4200,-565,0,-28,'middle',true], 'adp.c':[4440,-615,0,-28], 'atp.c':[4640,-645,0,-30,'middle',true],
    'xmp.c':[4090,-146,0,-25], 'gmp.c':[4290,-238,0,-26,'middle',true],
    'gdp.c':[4490,-260,0,-25], 'gtp.c':[4650,-285,0,-26],
    'adenine.c':[4140,-861,0,-29], 'hypox.c':[3690,-825,0,-27], 'guanine.c':[4370,11,0,30],
    'inosine.c':[4045,-783,0,-24], 'xan.c':[3540,-970,0,-26], 'urate.c':[3160,-1000,0,-26,'middle',true],
    'adenosine.c':[4390,-844,0,-26], 'guanosine.c':[4255,188,0,26],
    'cp.c':[2680,133,0,-25], 'casp.c':[2400,205,0,-28], 'dhor.c':[2350,425,0,27],
    'orotate.c':[2780,465,0,27], 'omp.c':[3030,280,0,-25],
    'ump.c':[3280,220,0,28,'middle',true], 'udp.c':[3500,237,0,-24], 'utp.c':[3750,254,0,27],
    'ctp.c':[4010,270,0,-25,'middle',true], 'cmp.c':[4060,495,0,26], 'cdp.c':[4270,441,0,-26],
    'rib1p.c':[2620,-750,0,-28],
    'thymine.c':[3570,846,0,26],'dhthymine.c':[3850,875,0,26], 'ncbai.c':[4130,837,0,-25], 'baib.c':[4430,857,0,26],
    'uridine.c':[3130,540,0,-27], 'uracil.c':[3350,681,0,24],
    'dhuracil.c':[3630,698,0,-25], 'ncbala.c':[3890,746,0,-28], 'bala.c':[4230,774,0,-27],
  });
  roads(view,[
    ['ppat','Glutamine–PRPP amidotransferase','c',ana,'prpp.c','pram.c',
      'prpp:-1 gln:-1 pram:1 glu:1 ppi:1',{short:'PRPP amidotransferase'}],
    ['gars','GAR synthetase','c',ana,'pram.c','gar.c','pram:-1 gly:-1 atp:-1 gar:1 adp:1 pi:1'],
    ['gart','GAR transformylase','c',ana,'gar.c','fgar.c','gar:-1 fthf:-1 fgar:1 thf:1'],
    ['fgams','FGAM synthetase','c',ana,'fgar.c','fgam.c','fgar:-1 gln:-1 atp:-1 fgam:1 glu:1 adp:1 pi:1'],
    ['airs','AIR synthetase','c',ana,'fgam.c','air.c','fgam:-1 atp:-1 air:1 adp:1 pi:1'],
    ['airc','AIR carboxylase','c',ana,'air.c','cair.c','air:-1 co2:-1 cair:1'],
    ['saicars','SAICAR synthetase','c',ana,'cair.c','saicar.c','cair:-1 asp:-1 atp:-1 saicar:1 adp:1 pi:1'],
    ['adsl1','Adenylosuccinate lyase · SAICAR','c',ana,'saicar.c','aicar.c','saicar:-1 aicar:1 fum:1',{short:'SAICAR lyase'}],
    ['atic1','AICAR transformylase','c',ana,'aicar.c','faicar.c','aicar:-1 fthf:-1 faicar:1 thf:1'],
    ['atic2','IMP cyclohydrolase','c',ana,'faicar.c','imp.c','faicar:-1 imp:1 h2o:1'],
    ['adss','Adenylosuccinate synthetase','c',ana,'imp.c','adenylosuc.c','imp:-1 asp:-1 gtp:-1 adenylosuc:1 gdp:1 pi:1'],
    ['adsl2','Adenylosuccinate lyase','c',ana,'adenylosuc.c','amp.c','adenylosuc:-1 amp:1 fum:1'],
    ['adk','Adenylate kinase','c',sh,'amp.c','adp.c','amp:-1 atp:-1 adp:2',{reverse:true,pairs:[['amp.c','adp.c'],['atp.c','adp.c']]}],
    ['ndkATP','Nucleoside diphosphate kinase · ATP regeneration','c',sh,'adp.c','atp.c','adp:-1 gtp:-1 atp:1 gdp:1',
      {short:'NDP kinase',reverse:true,pairs:[['adp.c','atp.c'],['gtp.c','gdp.c']]}],
    ['impdh','IMP dehydrogenase','c',ana,'imp.c','xmp.c','imp:-1 nad:-1 xmp:1 nadh:1'],
    ['gmps','GMP synthetase','c',ana,'xmp.c','gmp.c','xmp:-1 gln:-1 atp:-1 gmp:1 glu:1 amp:1 ppi:1'],
    ['gmk','Guanylate kinase','c',sh,'gmp.c','gdp.c','gmp:-1 atp:-1 gdp:1 adp:1',{reverse:true}],
    ['ndkGTP','Nucleoside diphosphate kinase · GTP','c',sh,'gdp.c','gtp.c','gdp:-1 atp:-1 gtp:1 adp:1',{short:'NDP kinase',reverse:true}],
    ['aprt','Adenine phosphoribosyltransferase','c',ana,'adenine.c','amp.c','adenine:-1 prpp:-1 amp:1 ppi:1',{short:'APRT',pairs:[['adenine.c','amp.c'],['prpp.c','amp.c']]}],
    ['hgprtH','Hypoxanthine phosphoribosyltransferase','c',ana,'hypox.c','imp.c','hypox:-1 prpp:-1 imp:1 ppi:1',{short:'HGPRT',pairs:[['hypox.c','imp.c'],['prpp.c','imp.c']]}],
    ['hgprtG','Guanine phosphoribosyltransferase','c',ana,'guanine.c','gmp.c','guanine:-1 prpp:-1 gmp:1 ppi:1',{short:'HGPRT',pairs:[['guanine.c','gmp.c'],['prpp.c','gmp.c']]}],
    ['amp5nt','AMP 5′-nucleotidase','c',cat,'amp.c','adenosine.c','amp:-1 adenosine:1 pi:1'],
    ['ada','Adenosine deaminase','c',cat,'adenosine.c','inosine.c','adenosine:-1 inosine:1 ammonium:1'],
    ['pnpI','Purine nucleoside phosphorylase','c',cat,'inosine.c','hypox.c','inosine:-1 pi:-1 hypox:1 rib1p:1',{description:'Phosphorolysis forms ribose 1-phosphate. The phosphopentomutase reaction connects ribose 1-phosphate to ribose 5-phosphate.'}],
    ['gmp5nt','GMP 5′-nucleotidase','c',cat,'gmp.c','guanosine.c','gmp:-1 guanosine:1 pi:1'],
    ['pnpG','Guanosine phosphorylase','c',cat,'guanosine.c','guanine.c','guanosine:-1 pi:-1 guanine:1 rib1p:1',{description:'Produces ribose 1-phosphate through phosphorolysis.'}],
    ['gdase','Guanine deaminase','c',cat,'guanine.c','xan.c','guanine:-1 xan:1 ammonium:1',{bend:200,detail:true}],
    ['xdh1','Xanthine oxidoreductase · hypoxanthine','c',cat,'hypox.c','xan.c','hypox:-1 nad:-1 xan:1 nadh:1',{short:'Xanthine dehydrogenase'}],
    ['xdh2','Xanthine oxidoreductase · xanthine','c',cat,'xan.c','urate.c','xan:-1 nad:-1 urate:1 nadh:1',{short:'Xanthine dehydrogenase'}],
    ['cad1','CAD · Carbamoyl phosphate synthetase II','c',ana,'gln.c','cp.c','gln:-1 hco3:-1 atp:-2 cp:1 glu:1 adp:2 pi:1',
      {short:'CAD · CPS II',bend:-170,detail:true,description:'Cytosolic carbamoyl phosphate production uses glutamine nitrogen. The mitochondrial CPS1 pool belongs to the urea cycle.',
        regulation:[{regulator:'UTP',effect:'Inhibition',mechanism:'Feedback',description:'UTP provides feedback on mammalian CAD activity.'},
          {regulator:'PRPP',effect:'Activation',mechanism:'Allosteric',description:'PRPP stimulates CAD activity.'}]}],
    ['cad2','CAD · Aspartate transcarbamylase','c',ana,'cp.c','casp.c','cp:-1 asp:-1 casp:1 pi:1',{short:'CAD · ATCase'}],
    ['cad3','CAD · Dihydroorotase','c',ana,'casp.c','dhor.c','casp:-1 dhor:1 h2o:1',{short:'CAD · Dihydroorotase'}],
    ['dhodh','Dihydroorotate dehydrogenase','q',ana,'dhor.c','orotate.c','dhor.c:-1 q.q:-1 orotate.c:1 qh2.q:1',
      {bend:55,short:'DHODH · respiratory link',url:'https://pubmed.ncbi.nlm.nih.gov/10673429/',
        description:'Human DHODH is associated with the inner mitochondrial membrane on the intermembrane-space side, and uses ubiquinone as electron acceptor.'}],
    ['umps1','Orotate phosphoribosyltransferase','c',ana,'orotate.c','omp.c','orotate:-1 prpp:-1 omp:1 ppi:1',{pairs:[['orotate.c','omp.c'],['prpp.c','omp.c']]}],
    ['umps2','OMP decarboxylase','c',ana,'omp.c','ump.c','omp:-1 ump:1 co2:1'],
    ['umpk','UMP–CMP kinase · UMP','c',sh,'ump.c','udp.c','ump:-1 atp:-1 udp:1 adp:1',{reverse:true,short:'UMP kinase'}],
    ['ndkUTP','Nucleoside diphosphate kinase · UTP','c',sh,'udp.c','utp.c','udp:-1 atp:-1 utp:1 adp:1',{reverse:true,short:'NDP kinase'}],
    ['ctps','CTP synthetase','c',ana,'utp.c','ctp.c','utp:-1 atp:-1 gln:-1 ctp:1 adp:1 pi:1 glu:1'],
    ['cmpk','UMP–CMP kinase · CMP','c',sh,'cmp.c','cdp.c','cmp:-1 atp:-1 cdp:1 adp:1',{reverse:true,short:'CMP kinase'}],
    ['ndkCTP','Nucleoside diphosphate kinase · CTP','c',sh,'cdp.c','ctp.c','cdp:-1 atp:-1 ctp:1 adp:1',{reverse:true,short:'NDP kinase'}],
    ['mutR','Phosphopentomutase','c',sh,'rib1p.c','r5p.c','rib1p:-1 r5p:1',{reverse:true,bend:-50,detail:true}],
    ['ump5nt','UMP 5′-nucleotidase','c',cat,'ump.c','uridine.c','ump:-1 uridine:1 pi:1'],
    ['uridineKinase','Uridine kinase','c',ana,'uridine.c','ump.c','uridine:-1 atp:-1 ump:1 adp:1',{bend:-45}],
    ['upp','Uridine phosphorylase','c',cat,'uridine.c','uracil.c','uridine:-1 pi:-1 uracil:1 rib1p:1',{reverse:true,description:'The sugar phosphate produced in phosphorolysis is ribose 1-phosphate.'}],
    ['dpyd','Dihydropyrimidine dehydrogenase','c',cat,'uracil.c','dhuracil.c','uracil:-1 nadph:-1 dhuracil:1 nadp:1',{short:'DPYD'}],
    ['dpys','Dihydropyrimidinase','c',cat,'dhuracil.c','ncbala.c','dhuracil:-1 ncbala:1'],
    ['upb','β-Ureidopropionase','c',cat,'ncbala.c','bala.c','ncbala:-1 bala:1 co2:1 ammonium:1'],
    ['dpydT','Dihydropyrimidine dehydrogenase · thymine','c',cat,'thymine.c','dhthymine.c','thymine:-1 nadph:-1 dhthymine:1 nadp:1',{short:'DPYD'}],
    ['dpysT','Dihydropyrimidinase · thymine','c',cat,'dhthymine.c','ncbai.c','dhthymine:-1 ncbai:1'],
    ['upbT','β-Ureidopropionase · thymine','c',cat,'ncbai.c','baib.c','ncbai:-1 baib:1 co2:1 ammonium:1'],

  ],source);
  routeNucleotides(view);
}

function routeNucleotides(view) {
  const purineSteps={ppat:1,gars:1,gart:1,fgams:1,airs:1,airc:1,saicars:1,adsl1:1,atic1:1,atic2:1};
  pathway(view,'purine','De novo purine synthesis','prpp.c','imp.c',purineSteps,
    {tone:ana,landmark:[2650,-680,'DE NOVO PURINES'],note:'The purine ring is assembled on PRPP. The IMP junction branches toward adenine and guanine nucleotides.'});
  pathway(view,'adenineNucleotide','Adenine nucleotide synthesis','prpp.c','amp.c',
    {...purineSteps,adss:1,adsl2:1},
    {tone:ana,summary:false,note:'AMP is produced from IMP. Nearby kinase steps show how adenine nucleotides receive phosphate to form ATP.'});
  pathway(view,'pyrimidine','De novo pyrimidine synthesis','gln.c','ump.c',{cad1:1,cad2:1,cad3:1,dhodh:1,umps1:1,umps2:1},
    {tone:ana,landmark:[3240,24,'DE NOVO PYRIMIDINES']});
  pathway(view,'purineBreak','Purine degradation','amp.c','urate.c',{amp5nt:1,ada:1,pnpI:1,xdh1:1,xdh2:1},{tone:cat});
  pathway(view,'thymineBreak','Thymine degradation','thymine.c','baib.c',{dpydT:1,dpysT:1,upbT:1},{tone:cat,note:'Thymine is reduced and hydrolyzed to β-aminoisobutyrate. Its subsequent degradation can feed the propionyl-CoA pathway.'});
  pathway(view,'uracilBreak','Uracil degradation','uracil.c','bala.c',{dpyd:1,dpys:1,upb:1},{tone:cat});
}

export function deoxynucleotides(view) {
  place(view,{
    'dadp.c':[4430,-435], 'datp.c':[4660,-425],
    'dgdp.c':[4480,-65,0,26], 'dgtp.c':[4680,-75,0,26],
    'dcdp.c':[4400,622], 'dctp.c':[4635,620],
    'dudp.c':[3420,420], 'dutp.c':[3685,480],
    'dump.c':[3770,943,0,-25,'middle',true], 'dtmp.c':[4100,990,0,26,'middle',true],
    'dtdp.c':[4380,993,0,-26], 'dttp.c':[4640,962,0,27],
    'thf.c':[3250,596,0,22], 'mthf.c':[3520,904,0,24],
    'dhf.c':[4060,1130,0,25], 'fthf.c':[3230,795,0,27],
    'ser.c':[2860,722,0,24], 'gly.c':[2970,961,0,24], 'phosphoserine.c':[2640,742],
    'phosphohydroxypyruvate.c':[2350,638,0,23],
  });
  const reductions=[
    ['adp','dadp','datp'],['gdp','dgdp','dgtp'],['udp','dudp','dutp'],['cdp','dcdp','dctp'],
  ].flatMap(([d,dd,dt])=>[
    ['rnr_'+d,'Ribonucleotide reductase · '+d.toUpperCase(),'c',ana,d+'.c',dd+'.c',
      d+':-1 trx:-1 '+dd+':1 trxox:1',{short:'Ribonucleotide reductase',
        description:'Reduces a ribonucleoside diphosphate using the reduced thioredoxin system.'}],
    ['kinase_'+dd,'Deoxynucleotide diphosphate kinase','c',ana,dd+'.c',dt+'.c',
      dd+':-1 atp:-1 '+dt+':1 adp:1',{short:'NDP kinase'}],
  ]);
  roads(view,[
    ...reductions,
    ['dut','dUTP diphosphatase','c',cat,'dutp.c','dump.c','dutp:-1 dump:1 ppi:1'],
    ['tyms','Thymidylate synthase','c',ana,'dump.c','dtmp.c','dump:-1 mthf:-1 dtmp:1 dhf:1',
      {regulation:[{regulator:'FdUMP',effect:'Inhibition',mechanism:'Antimetabolite',description:'FdUMP forms an inhibitory complex with thymidylate synthase and the folate cofactor.'}]}],
    ['tmpk','Thymidylate kinase','c',ana,'dtmp.c','dtdp.c','dtmp:-1 atp:-1 dtdp:1 adp:1'],
    ['ndkTTP','Nucleoside diphosphate kinase · dTTP','c',sh,'dtdp.c','dttp.c','dtdp:-1 atp:-1 dttp:1 adp:1',{short:'NDP kinase',reverse:true}],
    ['dhfr','Dihydrofolate reductase','c',ana,'dhf.c','thf.c','dhf:-1 nadph:-1 thf:1 nadp:1',
      {bend:120,short:'DHFR',regulation:[{regulator:'Methotrexate',effect:'Inhibition',mechanism:'Folate analogue',description:'Methotrexate inhibits regeneration of tetrahydrofolate by DHFR.'}]}],
    ['shmt','Serine hydroxymethyltransferase','c',sh,'thf.c','mthf.c','thf:-1 ser:-1 mthf:1 gly:1',
      {reverse:true,short:'SHMT',cofactors:['PLP'],pairs:[['thf.c','mthf.c'],['ser.c','gly.c']]}],
    ['mthfd','Methylene-THF dehydrogenase / cyclohydrolase','c',sh,'mthf.c','fthf.c','mthf:-1 nadp:-1 fthf:1 nadph:1',
      {short:'MTHFD1',reverse:true}],
    ['phgdh','Phosphoglycerate dehydrogenase','c',ana,'pg3.c','phosphohydroxypyruvate.c','pg3:-1 nad:-1 phosphohydroxypyruvate:1 nadh:1',
      {short:'PHGDH',bend:-125,detail:true}],
    ['psat','Phosphoserine aminotransferase','c',ana,'phosphohydroxypyruvate.c','phosphoserine.c',
      'phosphohydroxypyruvate:-1 glu:-1 phosphoserine:1 akg:1',{cofactors:['PLP']}],
    ['psph','Phosphoserine phosphatase','c',ana,'phosphoserine.c','ser.c','phosphoserine:-1 ser:1 pi:1'],
  ],rrSource);
  pathway(view,'thymidylate','Thymidylate synthesis','dump.c','dttp.c',{tyms:1,tmpk:1,ndkTTP:1},
    {tone:ana,landmark:[4350,867,'DEOXYNUCLEOTIDES'],note:'Thymidylate synthase uses a reduced one-carbon folate donor. DHFR and SHMT regenerate its folate supply.'});
  pathway(view,'serine','Serine biosynthesis','pg3.c','ser.c',{phgdh:1,psat:1,psph:1},{tone:ana});
}
