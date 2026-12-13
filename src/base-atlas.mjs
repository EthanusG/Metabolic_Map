import { liverProfile, mammalianTissues } from './mammalian.mjs';
import { leafProfiles, seedProfile } from './plant.mjs';
import { enterocyte } from './enterocyte.mjs';
import { comparisons } from './comparisons.mjs';
import { lipidSynthesis, fattyAcidSynthesis, ketones, betaOxidation, sterols, lipidExtensions, hepaticLipoproteins, peroxisomalLiver, unsaturatedOxidation } from './lipid-network.mjs';
import { bileAcids } from './bile-network.mjs';
import { nucleotides, deoxynucleotides } from './nucleotide-network.mjs';
import { respiration, hepaticShuttles } from './respiration.mjs';
import { hepaticAminoAcids, hepaticAminoSynthesis, branchedChains } from './amino-network.mjs';
import { aromaticSynthesis, histidineSynthesis, plastidFattyAcids } from './precursor-network.mjs';
import { place, roads, pathway, smoothCorridor } from './network.mjs';

function liverAtlas() {
  const view=liverProfile();
  view.geography.extent=[-1410,-1150,4800,2730];
  view.geography.contours[0].d='M -1190 -880 C -950 -1040 2850 -1140 4140 -940 C 4565 -862 4560 -423 4690 160 C 4720 723 4456 975 4450 1504 C 4590 2155 4195 2500 3638 2520 C 2790 2600 1060 2620 -348 2525 C -886 2490 -1230 2130 -1256 1670 C -1270 1250 -1210 903 -1250 553 C -1308 151 -1360 -698 -1190 -880 Z';
  const outer='M 1173 433 C 1298 382 1540 368 1760 383 C 2130 407 2546 420 2791 682 C 3025 965 3042 1318 3100 1590 C 3188 1934 3136 2265 2885 2404 C 2516 2610 1740 2378 1440 2250 C 1130 2118 1064 1852 1065 1592 C 1064 1320 1029 1140 1064 1045 C 1082 961 1103 892 1101 823 C 1098 743 1072 663 1070 593 C 1069 514 1099 463 1173 433 Z';
  const inner='M 1191 457 C 1250 428 1349 414 1420 425 C 1450 429 1450 470 1490 460 C 1530 450 1530 411 1605 421 C 2100 440 2490 465 2725 692 C 2888 848 2906 1040 2960 1240 C 3032 1467 3078 1724 3080 1928 C 3079 2078 3033 2211 2886 2314 C 2640 2470 2260 2404 1980 2290 C 1880 2248 1840 2196 1810 2220 C 1790 2232 1820 2268 1744 2247 C 1450 2180 1270 2090 1197 1920 C 1134 1772 1145 1599 1131 1450 C 1123 1320 1119 1195 1119 1043 C 1111 976 1140 893 1144 829 C 1149 742 1100 656 1102 594 C 1100 536 1130 486 1191 457 Z';
  view.geography.contours.splice(1,3,{d:outer,kind:'outer-shadow'},{d:outer,kind:'outer-membrane'},{d:inner,kind:'inner-membrane'});
  view.geography.landmarks=view.geography.landmarks.filter(l=>l.kind!=='boundary');
  view.geography.regions.c=[-860,-820,1500,1370];
  view.geography.regions.m=[1060,395,3100,2400];
  nucleotides(view);
  deoxynucleotides(view);
  lipidSynthesis(view);
  fattyAcidSynthesis(view);
  ketones(view,true);
  betaOxidation(view);
  sterols(view);
  lipidExtensions(view);
  peroxisomalLiver(view);
  bileAcids(view);
  hepaticLipoproteins(view);
  unsaturatedOxidation(view);
  hepaticAminoAcids(view);
  hepaticAminoSynthesis(view);
  respiration(view,{hepatic:true,etf:true});
  hepaticShuttles(view);
  showAerobicGlucose(view);
  for (const corridor of [
    ['ppat','gars','gart','fgams','airs','airc','saicars','adsl1','atic1','atic2'],
    ['cad2','cad3','dhodh','umps1','umps2','umpk','ndkUTP','ctps'],
    ['mvk','pmvk','mvd','idi','gpps','fpps','sqs','sqle','lss','cyp51','tm7sf2','c4demethyl1','c4demethyl2','ebp','sc5d','dhcr7','dhcr24'],
    ['fasCond','fasKR','fasDH','fasER','fasRounds','fasTE'],
    ['betaDehydrogenase','betaHydratase','betaHydroxy','betaThiolase'],
    ['peroxDehydrogenase','peroxHydratase','peroxHydroxy','peroxThiolase'],
    ['tat','hpdd','hgd','mai','fah'],
  ]) smoothCorridor(view,corridor);
  const overviewLabels = {
    glycogenBreakdown:{ x:-558, y:3 },
    thymidylate:{ x:4080, y:718 },
    tyrosineCatabolism:{ text:'AMINO ACID DEGRADATION', x:4190, y:1190 },
  };
  for (const label of view.geography.landmarks) {
    if (overviewLabels[label.route]) Object.assign(label,overviewLabels[label.route]);
  }
  return view;
}

function moreTissuePaths(view) {
  const adipose=view.id.endsWith('adipocyte');
  const thermogenic=view.id==='brown-adipocyte';
  const ketoneUser=['heart','astrocyte','neuron','skeletal'].includes(view.id);
  if (adipose) lipidSynthesis(view,{adipose:true});
  if (ketoneUser) {
    ketones(view);
    view.geography.extent[3]=Math.max(1810,view.geography.extent[3]);
  }
  if (view.id==='skeletal') {
    view.geography.extent=[-540,-474,3780,1940];
    view.geography.contours[0].d='M -305 -242 C 360 -389 2175 -380 3160 -221 C 3570 -139 3620 355 3608 870 C 3605 1420 3300 1651 2810 1695 C 1960 1755 223 1715 -248 1458 C -391 1318 -389 947 -393 548 C -400 225 -423 -97 -305 -242 Z';
    const contour=view.geography.contours.find(item=>item.kind==='outer-membrane');
    contour.d='M 1173 433 C 1325 359 1820 370 2174 437 C 2710 530 3063 608 3176 990 C 3300 1410 3102 1667 2653 1677 C 2140 1687 1535 1560 1250 1360 C 1070 1238 1030 1143 1064 1045 C 1098 920 1110 830 1092 744 C 1045 559 1084 490 1173 433 Z';
    view.geography.contours.find(item=>item.kind==='outer-shadow').d=contour.d;
    view.geography.contours.find(item=>item.kind==='inner-membrane').d='M 1191 457 C 1360 387 1890 402 2190 482 C 2720 583 3030 654 3125 1010 C 3222 1380 3077 1613 2655 1625 C 2180 1640 1580 1520 1290 1330 C 1098 1200 1096 1120 1119 1043 C 1148 930 1144 831 1130 740 C 1078 565 1098 501 1191 457 Z';
    view.geography.landmarks=view.geography.landmarks.filter(item=>item.kind!=='boundary');
    view.geography.regions.m=[1050,375,3250,1690];
    branchedChains(view);
  }
  if (view.id==='heart' || thermogenic) {
    view.geography.extent=[-740,-445,2680,2410];
    place(view,{'palmcoa.c':[1030,1660,0,-27],'fatty.c':[690,1760,0,-25],...(!adipose?{'fatty.b':[355,1810,0,-25]}:{})});
    const outer=view.geography.contours.find(item=>item.kind==='outer-membrane');
    outer.d='M 1173 433 C 1421 331 1880 363 2080 510 C 2278 659 2210 1038 2190 1408 C 2181 1668 2134 1827 1910 1935 C 1627 2070 1275 1975 1126 1713 C 945 1398 1010 1180 1064 1045 C 1100 957 1138 854 1101 725 C 1053 554 1091 481 1173 433 Z';
    view.geography.contours.find(item=>item.kind==='outer-shadow').d=outer.d;
    view.geography.contours.find(item=>item.kind==='inner-membrane').d='M 1191 457 C 1492 378 1898 411 2054 548 C 2234 705 2140 1060 2138 1377 C 2136 1535 2077 1779 1879 1880 C 1630 2009 1280 1918 1170 1677 C 1027 1367 1068 1175 1119 1043 C 1162 938 1164 841 1144 725 C 1109 565 1097 505 1191 457 Z';
    view.geography.landmarks=view.geography.landmarks.filter(item=>item.kind!=='boundary');
    view.geography.regions.m=[1020,345,2200,2005];
    if (!thermogenic) view.geography.contours[0].d='M -330 -270 C 310 -403 1610 -352 2060 -209 C 2350 -97 2350 573 2330 994 C 2300 1395 2480 2165 2200 2270 C 1910 2380 1880 1670 1000 1625 C 550 1590 100 1780 -385 1550 C -610 1425 -570 1020 -520 680 C -475 310 -720 -184 -330 -270 Z';
    if (!adipose) roads(view,[
      ['fattyUptake','Long-chain fatty acid uptake','pm','transport','fatty.b','fatty.c','fatty.b:-1 fatty.c:1',{aliases:'CD36 fatty acid translocase'}],
      ['acs','Long-chain acyl-CoA synthetase','c','ana','fatty.c','palmcoa.c','fatty:-1 coa:-1 atp:-1 palmcoa:1 amp:1 ppi:1',{short:'Acyl-CoA synthetase'}],
    ],'S17 pp. 14–20; S23 pp. 24–28');
    betaOxidation(view,{coordinates:[[1410,1480],[1565,1620],[1530,1785],[1370,1825],[1210,1670]]});
  }
  respiration(view,{thermogenic,etf:view.id==='heart'||thermogenic});
  showAerobicGlucose(view);
  return view;
}

function showAerobicGlucose(view) {
  const cycle=Object.fromEntries(Object.entries(view.routes.cycle.steps).map(([id,n])=>[id,2*n]));
  pathway(view,'aerobicGlucose','Aerobic glucose oxidation','glc.c','co2.m',
    {...view.routes.glycolysis.steps,vdac:2,mpc:2,pdh:2,...cycle},{
      tone:'cat',region:'Cytosol and mitochondrion',
      note:'One glucose yields six CO₂. The energy summary combines substrate-level phosphorylation with the theoretical yield from reduced carriers at the end of the mapped carbon reactions.',
    });
}

const leaves=leafProfiles();
const c3=leaves.find(p=>p.id==='c3');
aromaticSynthesis(c3);
plastidFattyAcids(c3);
const teaching=[...comparisons(),enterocyte()];
histidineSynthesis(teaching.find(p=>p.id==='ecoli'));

function discardUnusedCoordinates(view) {
  const used=new Set(Object.values(view.geography.streets).flatMap(street=>
    [street,...(street.extra || [])].flatMap(({from,to})=>[from,to].filter(Boolean)),
  ));
  for (const id of Object.keys(view.geography.nodes)) if (!used.has(id)) delete view.geography.nodes[id];
  return view;
}

export const profiles = [
  liverAtlas(),...mammalianTissues().map(moreTissuePaths),...leaves,seedProfile(),...teaching,
].map(discardUnusedCoordinates);
export const profilesById = new Map(profiles.map(profile=>[profile.id,profile]));
