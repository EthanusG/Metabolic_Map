import { additionalChemicals } from './chemistry.mjs';
import { place, roads, pathway } from './network.mjs';

for (const [id,name,formula,charge,color='intermediate'] of [
  ['bh4','Tetrahydrobiopterin','C9H15N5O3',0],
  ['bh2','Dihydrobiopterin','C9H13N5O3',0],
  ['hpp','4-Hydroxyphenylpyruvate','C9H7O4',-1],
  ['hga','Homogentisate','C8H7O4',-1],
  ['maa','Maleylacetoacetate','C8H7O6',-1],
  ['faa','Fumarylacetoacetate','C8H7O6',-1],
  ['kiv','α-Ketoisovalerate','C5H7O3',-1],
  ['kic','α-Ketoisocaproate','C6H9O3',-1],
  ['kmv','3-Methyl-2-oxopentanoate','C6H9O3',-1],
  ['isobcoa','Isobutyryl-CoA','C25H38N7O17P3S',-4],
  ['isovcoa','Isovaleryl-CoA','C26H40N7O17P3S',-4],
  ['mbcoa','2-Methylbutyryl-CoA','C26H40N7O17P3S',-4],
  ['mcro','3-Methylcrotonyl-CoA','C26H38N7O17P3S',-4],
  ['mgca','3-Methylglutaconyl-CoA','C27H37N7O19P3S',-5],
  ['methacoa','Methacrylyl-CoA','C25H36N7O17P3S',-4],
  ['hibcoa','3-Hydroxyisobutyryl-CoA','C25H38N7O18P3S',-4],
  ['hiba','3-Hydroxyisobutyrate','C4H7O3',-1],
  ['mmsa','Methylmalonate semialdehyde','C4H5O3',-1],
  ['tigcoa','Tiglyl-CoA','C26H38N7O17P3S',-4],
  ['ohmbcoa','2-Methyl-3-hydroxybutyryl-CoA','C26H40N7O18P3S',-4],
  ['kembcoa','2-Methylacetoacetyl-CoA','C26H38N7O18P3S',-4],
]) additionalChemicals[id]={id,name,formula,charge,color,aliases:''};

const [cat,ana,sh,tr]=['cat','ana','shared','transport'];
const aminoSource='S18 pp. 37–57; S22 pp. 22–37';

export function hepaticAminoAcids(view) {
  place(view,{
    'asn.c':[3120,725,0,-24,'middle',true],
    'phe.c':[4470,803,0,-26,'middle',true],
    'tyr.c':[4380,1050,0,-25,'middle',true],
    'hpp.c':[4500,1190,0,-22],
    'hga.c':[4350,1310,0,-22],
    'maa.c':[4180,1200,0,-22],
    'faa.c':[4050,1015,0,-25],
    'acac.c':[2335,1590,0,22],
  });
  roads(view,[
    ['asns','Asparagine synthetase','c',ana,'asp.c','asn.c','asp:-1 gln:-1 atp:-1 asn:1 glu:1 amp:1 ppi:1'],
    ['pah','Phenylalanine hydroxylase','c',ana,'phe.c','tyr.c','phe:-1 bh4:-1 o2:-1 tyr:1 bh2:1',
      {cofactors:['Iron'],description:'Uses tetrahydrobiopterin as electron donor in formation of tyrosine.'}],
    ['tat','Tyrosine aminotransferase','c',cat,'tyr.c','hpp.c','tyr:-1 akg:-1 hpp:1 glu:1',{cofactors:['PLP']}],
    ['hpdd','4-Hydroxyphenylpyruvate dioxygenase','c',cat,'hpp.c','hga.c','hpp:-1 o2:-1 hga:1 co2:1',{short:'HPP dioxygenase'}],
    ['hgd','Homogentisate dioxygenase','c',cat,'hga.c','maa.c','hga:-1 o2:-1 maa:1'],
    ['mai','Maleylacetoacetate isomerase','c',cat,'maa.c','faa.c','maa:-1 faa:1',{short:'Maleylacetoacetate isomerase',cofactors:['Glutathione']}],
    ['fah','Fumarylacetoacetate hydrolase','c',cat,'faa.c','fum.c','faa:-1 fum:1 acac:1',
      {short:'FAH',pairs:[['faa.c','fum.c'],['faa.c','acac.c']]}],
  ],aminoSource);
  pathway(view,'tyrosineCatabolism','Phenylalanine and tyrosine degradation','phe.c','fum.c',
    {pah:1,tat:1,hpdd:1,hgd:1,mai:1,fah:1},{tone:cat,landmark:[4290,925,'AROMATIC AMINO ACID CATABOLISM'],
      note:'Phenylalanine is hydroxylated to tyrosine. The tyrosine chain yields fumarate and acetoacetate.'});
}

export function branchedChains(view) {
  place(view,{
    'val.c':[2920,185,0,-25,'middle',true],'leu.c':[3200,145,0,-25,'middle',true],
    'ile.c':[3500,185,0,-25,'middle',true],
    'kiv.c':[2930,420,0,-24],'kic.c':[3200,383,0,-25],'kmv.c':[3500,420,0,-26],
    'kiv.m':[2580,608,0,-25],'kic.m':[2740,708,0,-26],'kmv.m':[2900,813,0,-25],
    'isobcoa.m':[2550,815,0,-26],'isovcoa.m':[2730,908,0,29],'mbcoa.m':[2930,1020,0,-26],
    'methacoa.m':[2440,1007,0,-26],'hibcoa.m':[2190,1095,0,-25],'hiba.m':[1995,1140,0,-26],
    'mmsa.m':[1885,1370,0,28], 'prcoa.m':[2425,1480,0,27,'middle',true],
    'mcro.m':[2725,1135,0,-27], 'mgca.m':[2725,1355,0,26],'hmgcoa.m':[2835,1580,0,-26],
    'tigcoa.m':[3000,1178,0,-27],'ohmbcoa.m':[3030,1350,0,-28],'kembcoa.m':[2990,1510,0,27],
  });
  const entries=[
    ['val','kiv','isobcoa'],['leu','kic','isovcoa'],['ile','kmv','mbcoa'],
  ].flatMap(([amino,keto,acyl])=>[
    ['bcat_'+amino,'Branched-chain aminotransferase · '+amino.toUpperCase(),'c',sh,amino+'.c',keto+'.c',
      amino+':-1 akg:-1 '+keto+':1 glu:1',{short:'BCAT',reverse:true,cofactors:['PLP']}],
    ['bckPort_'+amino,'Branched-chain keto acid mitochondrial entry','m',tr,keto+'.c',keto+'.m',
      keto+'.c:-1 '+keto+'.m:1',{short:'Keto acid uptake'}],
    ['bckdh_'+amino,'Branched-chain keto acid dehydrogenase','m',cat,keto+'.m',acyl+'.m',
      keto+':-1 nad:-1 coa:-1 '+acyl+':1 co2:1 nadh:1',{short:'BCKDH',cofactors:['TPP','Lipoate','FAD (enzyme-bound)']}],
  ]);
  const etf=' etf:-1 etfh2:1';
  roads(view,[
    ...entries,
    ['ivd','Isovaleryl-CoA dehydrogenase','m',cat,'isovcoa.m','mcro.m','isovcoa:-1 mcro:1'+etf,{cofactors:['FAD (enzyme-bound)']}],
    ['mccc','3-Methylcrotonyl-CoA carboxylase','m',ana,'mcro.m','mgca.m','mcro:-1 hco3:-1 atp:-1 mgca:1 adp:1 pi:1',{cofactors:['Biotin']}],
    ['auh','3-Methylglutaconyl-CoA hydratase','m',cat,'mgca.m','hmgcoa.m','mgca:-1 hmgcoa:1'],
    ['hmgcl','HMG-CoA lyase','m',cat,'hmgcoa.m','acac.m','hmgcoa:-1 acac:1 accoa:1'],
    ['acadsbVal','Isobutyryl-CoA dehydrogenase','m',cat,'isobcoa.m','methacoa.m','isobcoa:-1 methacoa:1'+etf,{cofactors:['FAD (enzyme-bound)']}],
    ['echVal','Methacrylyl-CoA hydratase','m',cat,'methacoa.m','hibcoa.m','methacoa:-1 hibcoa:1'],
    ['hibch','3-Hydroxyisobutyryl-CoA hydrolase','m',cat,'hibcoa.m','hiba.m','hibcoa:-1 hiba:1 coa:1'],
    ['hibadh','3-Hydroxyisobutyrate dehydrogenase','m',cat,'hiba.m','mmsa.m','hiba:-1 nad:-1 mmsa:1 nadh:1'],
    ['aldh6','Methylmalonate-semialdehyde dehydrogenase','m',cat,'mmsa.m','prcoa.m','mmsa:-1 coa:-1 nad:-1 prcoa:1 co2:1 nadh:1',
      {short:'Methylmalonate-semialdehyde DH'}],
    ['acadsbIle','2-Methylbutyryl-CoA dehydrogenase','m',cat,'mbcoa.m','tigcoa.m','mbcoa:-1 tigcoa:1'+etf,{cofactors:['FAD (enzyme-bound)']}],
    ['echIle','Tiglyl-CoA hydratase','m',cat,'tigcoa.m','ohmbcoa.m','tigcoa:-1 ohmbcoa:1'],
    ['hsdIle','2-Methyl-3-hydroxybutyryl-CoA dehydrogenase','m',cat,'ohmbcoa.m','kembcoa.m','ohmbcoa:-1 nad:-1 kembcoa:1 nadh:1',
      {short:'Branched hydroxyacyl DH'}],
    ['thioIle','2-Methylacetoacetyl-CoA thiolase','m',cat,'kembcoa.m','prcoa.m','kembcoa:-1 coa:-1 prcoa:1 accoa:1'],
  ],aminoSource);
  pathway(view,'valine','Valine degradation','val.c','prcoa.m',
    {bcat_val:1,bckPort_val:1,bckdh_val:1,acadsbVal:1,echVal:1,hibch:1,hibadh:1,aldh6:1},
    {tone:cat,landmark:[3200,47,'BRANCHED-CHAIN AMINO ACIDS'],region:'Cytosol and mitochondrion'});
  pathway(view,'leucine','Leucine degradation','leu.c','acac.m',
    {bcat_leu:1,bckPort_leu:1,bckdh_leu:1,ivd:1,mccc:1,auh:1,hmgcl:1},{tone:cat,region:'Cytosol and mitochondrion'});
  pathway(view,'isoleucine','Isoleucine degradation','ile.c','prcoa.m',
    {bcat_ile:1,bckPort_ile:1,bckdh_ile:1,acadsbIle:1,echIle:1,hsdIle:1,thioIle:1},{tone:cat,region:'Cytosol and mitochondrion'});
}

for (const [id,name,formula,charge,color='amino'] of [
  ['homocys','L-Homocysteine','C4H9NO2S',0],
  ['cystath','L-Cystathionine','C7H14N2O4S',0],
  ['cys','L-Cysteine','C3H7NO2S',0],
  ['kb','2-Oxobutyrate','C4H5O3',-1,'intermediate'],
  ['gsa','L-Glutamate 5-semialdehyde','C5H9NO3',0],
  ['p5c','Δ¹-Pyrroline-5-carboxylate','C5H6NO2',-1],
  ['pro','L-Proline','C5H9NO2',0],
]) additionalChemicals[id]={id,name,formula,charge,color,aliases:''};

export function hepaticAminoSynthesis(view) {
  place(view,{
    'homocys.c':[2530,880,0,29], 'cystath.c':[2540,1060,0,-27],
    'cys.c':[2585,1290,0,28,'middle',true],
    'kb.c':[2880,1570,0,-26], 'kb.m':[2825,1745,0,-26],
    'gsa.m':[2320,785,0,-27], 'p5c.m':[2480,743,0,-26], 'pro.m':[2530,575,0,-27,'middle',true],
    'baib.m':[3020,1560,0,27], 'mmsa.m':[2800,1605,0,27],
  });
  roads(view,[
    ['cbs','Cystathionine β-synthase','c',ana,'homocys.c','cystath.c','homocys:-1 ser:-1 cystath:1 h2o:1',
      {cofactors:['PLP'],short:'Cystathionine β-synthase'}],
    ['cth','Cystathionine γ-lyase','c',ana,'cystath.c','cys.c','cystath:-1 cys:1 kb:1 ammonium:1',
      {cofactors:['PLP'],short:'Cystathionine γ-lyase',pairs:[['cystath.c','cys.c'],['cystath.c','kb.c']]}],
    ['kbPort','2-Oxobutyrate mitochondrial delivery','m',tr,'kb.c','kb.m','kb.c:-1 kb.m:1',{detail:true}],
    ['kbBckdh','2-Oxobutyrate dehydrogenation','m',cat,'kb.m','prcoa.m','kb:-1 coa:-1 nad:-1 prcoa:1 co2:1 nadh:1',
      {short:'BCKDH · 2-oxobutyrate',cofactors:['TPP','Lipoate','FAD']}],
    ['p5cs','Pyrroline-5-carboxylate synthase · reduction','m',ana,'glu.m','gsa.m',
      'glu:-1 atp:-1 nadph:-1 gsa:1 adp:1 pi:1 nadp:1',{short:'P5C synthase'}],
    ['p5cCyclization','Glutamate semialdehyde cyclization','m',sh,'gsa.m','p5c.m','gsa:-1 p5c:1 h2o:1',{short:'P5C formation'}],
    ['pycr','Pyrroline-5-carboxylate reductase','m',ana,'p5c.m','pro.m','p5c:-1 nadh:-1 pro:1 nad:1',{short:'P5C reductase'}],
    ['baibPort','β-Aminoisobutyrate mitochondrial delivery','m',tr,'baib.c','baib.m','baib.c:-1 baib.m:1',{detail:true}],
    ['agxt2','β-Aminoisobutyrate transaminase','m',cat,'baib.m','mmsa.m','baib:-1 pyr:-1 mmsa:1 ala:1',{short:'AGXT2',cofactors:['PLP']}],
    ['mmsaHep','Methylmalonate-semialdehyde dehydrogenase','m',cat,'mmsa.m','prcoa.m','mmsa:-1 coa:-1 nad:-1 prcoa:1 co2:1 nadh:1',
      {short:'Methylmalonate-semialdehyde DH'}],
  ],'S18 pp. 37–57; S22 pp. 22–37, 83–85');
  pathway(view,'transsulfuration','Cysteine synthesis by transsulfuration','homocys.c','cys.c',{cbs:1,cth:1},{tone:ana});
  pathway(view,'proline','Proline synthesis','glu.m','pro.m',{p5cs:1,p5cCyclization:1,pycr:1},{tone:ana,region:'Mitochondrial matrix'});
  pathway(view,'thymineToTCA','Thymine carbon to succinyl-CoA','thymine.c','succoa.m',
    {dpydT:1,dpysT:1,upbT:1,baibPort:1,agxt2:1,mmsaHep:1,pcc:1,mcee:1,mcm:1},
    {tone:cat,region:'Cytosol and mitochondrion'});
}
