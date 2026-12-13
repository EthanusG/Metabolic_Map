import { additionalChemicals } from './chemistry.mjs';
import { place, roads, pathway, smoothCorridor } from './network.mjs';

for (const [id,name,formula,charge,color='intermediate'] of [
  ['dahp','3-Deoxy-D-arabino-heptulosonate 7-phosphate','C7H11O10P',-2,'sugar'],
  ['dhq','3-Dehydroquinate','C7H9O6',-1,'sugar'],
  ['dhs','3-Dehydroshikimate','C7H7O5',-1,'sugar'],
  ['shikimate','Shikimate','C7H9O5',-1,'sugar'],
  ['shikimate3p','Shikimate 3-phosphate','C7H8O8P',-3,'sugar'],
  ['epsp','5-Enolpyruvylshikimate 3-phosphate','C10H9O10P',-4,'sugar'],
  ['chorismate','Chorismate','C10H8O6',-2,'sugar'],
  ['anthranilate','Anthranilate','C7H6NO2',-1,'amino'],
  ['pra','N-(5-Phosphoribosyl)anthranilate','C12H13NO9P',-3],
  ['cderp','1-(2-Carboxyphenylamino)-1-deoxy-D-ribulose 5-phosphate','C12H13NO9P',-3],
  ['indolegp','Indole-3-glycerol phosphate','C11H12NO6P',-2],
  ['indole','Indole','C8H7N',0],
  ['trp','L-Tryptophan','C11H12N2O2',0,'amino'],
  ['prephenate','Prephenate','C10H8O6',-2],
  ['arogenate','L-Arogenate','C10H12NO5',-1,'amino'],
  ['pratp','Phosphoribosyl-ATP','C15H19N5O20P4',-6,'nucleotide'],
  ['pramp','Phosphoribosyl-AMP','C15H20N5O14P2',-3,'nucleotide'],
  ['profar','Phosphoribosylformimino-AICAR phosphate','C15H22N5O15P2',-3,'nucleotide'],
  ['prfar','Phosphoribulosylformimino-AICAR phosphate','C15H22N5O15P2',-3,'nucleotide'],
  ['igp','Imidazole glycerol phosphate','C6H9N2O6P',-2,'amino'],
  ['iap','Imidazole acetol phosphate','C6H7N2O5P',-2,'amino'],
  ['hisp','Histidinol phosphate','C6H10N3O4P',-2,'amino'],
  ['hisol','L-Histidinol','C6H11N3O',0,'amino'],
  ['histidine','L-Histidine','C6H9N3O2',0,'amino'],
]) additionalChemicals[id]={id,name,formula,charge,color,aliases:''};

export function aromaticSynthesis(view) {
  view.geography.extent[1]=-856;
  const cell=view.geography.contours.find(c=>c.kind==='cell-boundary');
  cell.d='M -285 -285 C 107 -725 782 -819 1580 -797 C 2330 -774 2680 -552 2691 113 C 2706 428 2695 767 2690 942 C 2683 1490 2595 1950 2190 2000 C 1560 2075 485 1980 -67 1964 C -310 1954 -389 1650 -397 1200 C -399 757 -491 -170 -285 -285 Z';
  const chloroplast=view.geography.contours.find(c=>c.kind==='chloroplast');
  chloroplast.d='M 1028 177 C 997 23 892 -123 1004 -363 C 1155 -658 1650 -741 2084 -594 C 2415 -493 2470 -112 2455 187 C 2460 320 2445 480 2425 562 C 2356 829 2510 983 2348 1224 C 2165 1496 1580 1472 1170 1365 C 903 1290 820 1130 764 901 C 703 671 851 346 1028 177 Z';
  view.geography.regions.p=[735,-692,2470,1455];
  place(view,{
    'pep.p':[1150,-240,0,-26], 'dahp.p':[1310,-366,0,-26,'middle',false,'DAHP'],
    'dhq.p':[1580,-441,0,-26], 'dhs.p':[1830,-469,0,-26],
    'shikimate.p':[2050,-382,0,-26,'middle',true], 'shikimate3p.p':[2170,-240,0,-26],
    'epsp.p':[2270,-79,0,24,'middle',false,'EPSP'], 'chorismate.p':[2210,142,0,26,'middle',true],
    'prephenate.p':[1920,-173,0,-26], 'arogenate.p':[1680,-176,0,-26],
    'phe.p':[1520,-55,0,25,'middle',true], 'tyr.p':[1630,-2,0,25,'middle',true],
    'anthranilate.p':[2360,90,0,-25], 'pra.p':[2500,39,0,-25], 'cderp.p':[2650,70,0,-25],
    'indolegp.p':[2740,165,0,-24], 'indole.p':[2590,194,0,25],
    'trp.p':[2400,264,0,25,'middle',true],
  });
  roads(view,[
    ['dahps','DAHP synthase','p','ana','pep.p','dahp.p','pep:-1 e4p:-1 dahp:1 pi:1',
      {short:'DAHP synthase',pairs:[['pep.p','dahp.p'],['e4p.p','dahp.p']]}],
    ['dhqs','Dehydroquinate synthase','p','ana','dahp.p','dhq.p','dahp:-1 dhq:1 pi:1'],
    ['dhqd','Dehydroquinate dehydratase','p','ana','dhq.p','dhs.p','dhq:-1 dhs:1 h2o:1'],
    ['skdh','Shikimate dehydrogenase','p','ana','dhs.p','shikimate.p','dhs:-1 nadph:-1 shikimate:1 nadp:1'],
    ['sk','Shikimate kinase','p','ana','shikimate.p','shikimate3p.p','shikimate:-1 atp:-1 shikimate3p:1 adp:1'],
    ['epsps','EPSP synthase','p','ana','shikimate3p.p','epsp.p','shikimate3p:-1 pep:-1 epsp:1 pi:1'],
    ['chorismateSynth','Chorismate synthase','p','ana','epsp.p','chorismate.p','epsp:-1 chorismate:1 pi:1',
      {cofactors:['Reduced FMN'] }],
    ['chorismateMutase','Chorismate mutase','p','ana','chorismate.p','prephenate.p','chorismate:-1 prephenate:1',{bend:28}],
    ['ppatPlant','Prephenate aminotransferase','p','ana','prephenate.p','arogenate.p','prephenate:-1 glu:-1 arogenate:1 akg:1',{cofactors:['PLP']}],
    ['adt','Arogenate dehydratase','p','ana','arogenate.p','phe.p','arogenate:-1 phe:1 co2:1 h2o:1'],
    ['adhTyr','Arogenate dehydrogenase','p','ana','arogenate.p','tyr.p','arogenate:-1 nadp:-1 tyr:1 nadph:1 co2:1'],
  ],'S22 pp. 22–30; Arabidopsis shikimate pathway https://pubchem.ncbi.nlm.nih.gov/pathway/PathBank:SMP0012009');
  roads(view,[
    ['asa','Anthranilate synthase','p','ana','chorismate.p','anthranilate.p',
      'chorismate:-1 gln:-1 anthranilate:1 pyr:1 glu:1',{
        short:'Anthranilate synthase',url:'https://pubmed.ncbi.nlm.nih.gov/8587994/',
        regulation:[{regulator:'Tryptophan',effect:'Inhibition',mechanism:'Feedback',
          description:'Tryptophan inhibits anthranilate synthase at the entry to its biosynthetic branch.'}],
      }],
    ['pat','Anthranilate phosphoribosyltransferase','p','ana','anthranilate.p','pra.p',
      'anthranilate:-1 prpp:-1 pra:1 ppi:1',{short:'Phosphoribosyltransferase',url:'https://pubmed.ncbi.nlm.nih.gov/17796738/'}],
    ['pai','Phosphoribosylanthranilate isomerase','p','ana','pra.p','cderp.p',
      'pra:-1 cderp:1',{short:'PAI'}],
    ['igps','Indole-3-glycerol phosphate synthase','p','ana','cderp.p','indolegp.p',
      'cderp:-1 indolegp:1 co2:1',{short:'IGPS'}],
    ['trpA','Tryptophan synthase α-subunit','p','ana','indolegp.p','indole.p',
      'indolegp:-1 indole:1 gap:1',{
        short:'Tryptophan synthase α',description:'The α-subunit releases indole within the tryptophan synthase complex for use by the β-subunit.',
      }],
    ['trpB','Tryptophan synthase β-subunit','p','ana','indole.p','trp.p',
      'indole:-1 ser:-1 trp:1',{short:'Tryptophan synthase β',cofactors:['PLP']},
    ],
  ],'S22 pp. 22–30 · Plastidial aromatic amino acids');
  smoothCorridor(view,['asa','pat','pai','igps','trpA','trpB']);
  pathway(view,'tryptophan','Tryptophan synthesis','chorismate.p','trp.p',{
    asa:1,pat:1,pai:1,igps:1,trpA:1,trpB:1,
  },{tone:'ana',region:'Chloroplast stroma',
    note:'This chorismate branch uses glutamine, PRPP and serine. Tryptophan feeds back on anthranilate synthase.'});
  pathway(view,'phenylalanine','Phenylalanine synthesis','chorismate.p','phe.p',
    {chorismateMutase:1,ppatPlant:1,adt:1},{tone:'ana',region:'Chloroplast stroma'});
  pathway(view,'tyrosine','Tyrosine synthesis','chorismate.p','tyr.p',
    {chorismateMutase:1,ppatPlant:1,adhTyr:1},{tone:'ana',region:'Chloroplast stroma'});
  smoothCorridor(view,['dahps','dhqs','dhqd','skdh','sk','epsps','chorismateSynth']);
  pathway(view,'shikimate','Shikimate pathway','pep.p','chorismate.p',{dahps:1,dhqs:1,dhqd:1,skdh:1,sk:1,epsps:1,chorismateSynth:1},
    {region:'Chloroplast stroma',tone:'ana',landmark:[1690,-555,'SHIKIMATE PATHWAY']});
}

export function histidineSynthesis(view) {
  view.geography.extent=[-250,-850,3020,1680];
  view.geography.contours[0].d='M -61 -599 C 114 -805 910 -803 1659 -753 C 2388 -734 2800 -620 2820 -233 C 2881 338 2801 1438 2310 1515 C 1750 1635 441 1660 122 1485 C -100 1340 -101 940 -100 500 C -98 154 -210 -436 -61 -599 Z';
  place(view,{
    'r5p.c':[235,-410,0,-25], 'prpp.c':[520,-415,0,-25,'middle',true],
    'pratp.c':[780,-472,0,-25,'middle',false,'PR-ATP'], 'pramp.c':[1017,-500,0,-25,'middle',false,'PR-AMP'],
    'profar.c':[1270,-495,0,-25,'middle',false,'ProFAR'], 'prfar.c':[1515,-456,0,-26,'middle',false,'PRFAR'],
    'igp.c':[1770,-339,0,-26], 'aicar.c':[1530,-200,0,27,'middle',true],
    'iap.c':[1995,-171,0,-25], 'hisp.c':[2220,5,0,-25],
    'hisol.c':[2460,208,0,-25], 'histidine.c':[2590,495,0,-26,'middle',true],
  });
  roads(view,[
    ['prsB','PRPP synthetase','c','ana','r5p.c','prpp.c','r5p:-1 atp:-1 prpp:1 amp:1'],
    ['hisG','ATP phosphoribosyltransferase','c','ana','prpp.c','pratp.c','prpp:-1 atp:-1 pratp:1 ppi:1',
      {short:'HisG',regulation:[{regulator:'Histidine',effect:'Inhibition',mechanism:'Feedback',description:'Histidine regulates bacterial ATP phosphoribosyltransferase.'}]}],
    ['hisE','Phosphoribosyl-ATP diphosphatase','c','ana','pratp.c','pramp.c','pratp:-1 pramp:1 ppi:1',{short:'HisE'}],
    ['hisI','Phosphoribosyl-AMP cyclohydrolase','c','ana','pramp.c','profar.c','pramp:-1 profar:1',{short:'HisI'}],
    ['hisA','ProFAR isomerase','c','ana','profar.c','prfar.c','profar:-1 prfar:1',{short:'HisA'}],
    ['hisFH','Imidazole glycerol phosphate synthase','c','ana','prfar.c','igp.c','prfar:-1 gln:-1 igp:1 aicar:1 glu:1',
      {short:'HisF / HisH',junction:[1665,-388],outs:['aicar.c']}],
    ['hisB1','Imidazole glycerol phosphate dehydratase','c','ana','igp.c','iap.c','igp:-1 iap:1 h2o:1',{short:'HisB · dehydratase'}],
    ['hisC','Histidinol phosphate aminotransferase','c','ana','iap.c','hisp.c','iap:-1 glu:-1 hisp:1 akg:1',{short:'HisC',cofactors:['PLP']}],
    ['hisB2','Histidinol phosphatase','c','ana','hisp.c','hisol.c','hisp:-1 hisol:1 pi:1',{short:'HisB · phosphatase'}],
    ['hisD','Histidinol dehydrogenase','c','ana','hisol.c','histidine.c','hisol:-1 nad:-2 histidine:1 nadh:2',{short:'HisD'}],
  ],'S22 pp. 31–37; E. coli experimental pathway https://pmc.ncbi.nlm.nih.gov/articles/PMC5852967/');
  pathway(view,'histidine','Histidine biosynthesis','prpp.c','histidine.c',
    {hisG:1,hisE:1,hisI:1,hisA:1,hisFH:1,hisB1:1,hisC:1,hisB2:1,hisD:1},
    {tone:'ana',landmark:[1170,-660,'HISTIDINE BIOSYNTHESIS'],
      note:'Histidine feeds back on the first committed step. The pathway also generates AICAR, which can enter purine metabolism.'});
}

export function plastidFattyAcids(view) {
  const [x1,y1,,y2]=view.geography.extent;
  view.geography.extent=[x1,y1,3800,y2];
  const outer=view.geography.contours.find(c=>c.kind==='cell-boundary');
  outer.d='M -285 -285 C 107 -725 782 -819 1580 -797 C 2470 -775 3390 -771 3590 -430 C 3762 -127 3588 383 3460 758 C 3315 1169 3175 1534 2790 1810 C 2500 2030 1940 2059 1452 2029 C 851 1995 352 1974 -67 1964 C -310 1954 -389 1650 -397 1200 C -399 757 -491 -170 -285 -285 Z';
  const chloroplast=view.geography.contours.find(c=>c.kind==='chloroplast');
  chloroplast.d='M 1028 177 C 997 23 892 -123 1004 -363 C 1155 -658 1650 -741 2084 -594 C 2360 -493 2860 -678 3166 -548 C 3502 -405 3480 -39 3350 233 C 3178 586 2577 530 2425 562 C 2356 829 2510 983 2348 1224 C 2165 1496 1580 1472 1170 1365 C 903 1290 820 1130 764 901 C 703 671 851 346 1028 177 Z';
  view.geography.regions.p=[735,-692,3500,1455];
  place(view,{
    'pyr.p':[2460,-463,0,-26],
    'accoa.p':[2700,-493,0,26,'middle',true],
    'malcoa.p':[2880,-308,0,-27],
    'acacp.p':[2920,-530,0,-26],
    'malacp.p':[3060,-307,0,25],
    'ketoacp.p':[3290,-421,0,-28],
    'ohacp.p':[3360,-192,0,-28],
    'enacp.p':[3350,31,0,-28],
    'butacp.p':[3225,230,0,-28],
    'palacp.p':[2970,312,0,-28],
    'fatty.p':[2700,300,0,-26,'middle',true],
  });
  roads(view,[
    ['plastidPk','Plastid pyruvate kinase','p','cat','pep.p','pyr.p','pep:-1 adp:-1 pyr:1 atp:1',
      {short:'Plastid pyruvate kinase',d:'M 1150 -240 C 1380 -615 2010 -655 2460 -463',detail:true}],
    ['plastidPdh','Plastid pyruvate dehydrogenase','p','cat','pyr.p','accoa.p','pyr:-1 coa:-1 nad:-1 accoa:1 co2:1 nadh:1',
      {short:'Plastid PDH',cofactors:['TPP','Lipoyl groups','FAD (enzyme-bound)']}],
    ['plastidAcc','Plastid acetyl-CoA carboxylase','p','ana','accoa.p','malcoa.p','accoa:-1 hco3:-1 atp:-1 malcoa:1 adp:1 pi:1',
      {short:'Plastid ACC',cofactors:['Biotin']}],
    ['plastidAc','Acetyl-CoA:ACP transacylase','p','ana','accoa.p','acacp.p','accoa:-1 acp:-1 acacp:1 coa:1',
      {short:'Acetyl loading'}],
    ['plastidMal','Malonyl-CoA:ACP transacylase','p','ana','malcoa.p','malacp.p','malcoa:-1 acp:-1 malacp:1 coa:1',
      {short:'Malonyl loading'}],
    ['plastidKas','Ketoacyl-ACP synthase','p','ana','acacp.p','ketoacp.p','acacp:-1 malacp:-1 ketoacp:1 co2:1 acp:1',
      {short:'KAS · first condensation'}],
    ['plastidKAR','Ketoacyl-ACP reductase','p','ana','ketoacp.p','ohacp.p','ketoacp:-1 nadph:-1 ohacp:1 nadp:1',
      {short:'Ketoacyl reduction'}],
    ['plastidHAD','Hydroxyacyl-ACP dehydratase','p','ana','ohacp.p','enacp.p','ohacp:-1 enacp:1 h2o:1',
      {short:'Hydroxyacyl dehydration'}],
    ['plastidENR','Enoyl-ACP reductase','p','ana','enacp.p','butacp.p','enacp:-1 nadph:-1 butacp:1 nadp:1',
      {short:'Enoyl reduction'}],
    ['plastidFAS','Plastid FAS II · six further rounds','p','ana','butacp.p','palacp.p',
      'butacp:-1 malacp:-6 nadph:-12 palacp:1 acp:6 co2:6 nadp:12 h2o:6',{short:'6 further FAS II rounds'}],
    ['plastidFatB','Acyl-ACP thioesterase','p','ana','palacp.p','fatty.p','palacp:-1 fatty:1 acp:1',
      {short:'Acyl-ACP thioesterase'}],
  ],'S21 pp. 2–28 · Plant plastidial fatty acid synthesis');
  smoothCorridor(view,['plastidKas','plastidKAR','plastidHAD','plastidENR','plastidFAS','plastidFatB']);
  pathway(view,'plastidLipids','Plastid fatty acid synthesis','accoa.p','fatty.p',
    {plastidAcc:7,plastidAc:1,plastidMal:7,plastidKas:1,plastidKAR:1,plastidHAD:1,plastidENR:1,plastidFAS:1,plastidFatB:1},
    {tone:'ana',region:'Chloroplast stroma',landmark:[2965,-42,'PLASTID FATTY ACIDS'],
      note:'Plants carry out the chain extension with separate ACP-dependent enzymes. After the first round, the remaining rounds are shown as a summed reaction.'});
}
