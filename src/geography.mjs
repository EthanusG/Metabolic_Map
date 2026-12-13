export const extent = [50, 85, 2170, 1275];

// Each membrane is one closed contour. The inner contour includes the crista
// walls, so their lumens join the intermembrane space at the necks.
const outerShoulder = 'C 1855 344 2021 400 2103 527';
const innerLowerRight = 'C 2038 1079 1983 1123 1934 1148';

export const outerMembrane = [
  'M 1173 433 C 1298 382 1494 361 1662 353',
  outerShoulder, 'C 2190 661 2196 841 2130 985',
  'C 2063 1131 1909 1216 1722 1225 C 1544 1234 1352 1219 1213 1176',
  'C 1125 1149 1074 1108 1064 1045 C 1053 973 1095 891 1101 823',
  'C 1110 735 1071 659 1070 593 C 1069 519 1102 463 1173 433 Z',
].join(' ');

export const innerMembrane = [
  'M 1191 457 C 1230 439 1284 427 1333 419',
  'C 1355 415 1368 429 1358 449 C 1348 470 1317 480 1321 497',
  'C 1326 518 1377 495 1390 464 C 1400 441 1386 414 1419 406',
  'C 1482 391 1580 384 1663 381 C 1841 374 1999 423 2079 545',
  'C 2145 646 2161 770 2133 875 C 2120 926 2082 956 2026 969',
  'C 1962 984 1891 967 1839 976 C 1803 982 1794 995 1810 1004',
  'C 1833 1016 1910 1002 1961 997 C 2020 991 2061 1001 2052 1038',
  innerLowerRight,
  'C 1907 1162 1900 1148 1914 1128 C 1928 1109 1949 1097 1943 1084',
  'C 1935 1069 1906 1085 1886 1103 C 1853 1132 1877 1166 1842 1179',
  'C 1781 1198 1690 1202 1630 1198',
  'C 1601 1196 1592 1184 1588 1165 C 1584 1140 1568 1121 1543 1112',
  'C 1525 1105 1497 1103 1494 1117 C 1490 1136 1539 1130 1556 1155',
  'C 1571 1179 1548 1196 1512 1191',
  'C 1394 1181 1289 1170 1225 1149 C 1161 1128 1123 1098 1119 1043',
  'C 1114 973 1141 895 1144 829 C 1149 741 1104 662 1102 594',
  'C 1100 530 1132 484 1191 457 Z',
].join(' ');

export const landmarks = [
  { text:'CYTOSOL', x:221, y:272, kind:'region' },
  { text:'MITOCHONDRIAL MATRIX', x:1655, y:426, kind:'region matrix' },
  { text:'INTERMEMBRANE|SPACE', x:902, y:738, kind:'region ims-region', leader:'M 975 776 Q 1059 778 1121 794' },
  { text:'GLYCOLYSIS', route:'glycolysis', x:354, y:663 },
  { text:'PENTOSE PHOSPHATE PATHWAY', route:'oxidative', x:717, y:106 },
  { text:'CITRIC ACID CYCLE', route:'cycle', line:'M 1466 747 C 1562 676 1781 676 1923 743' },
  { text:'Outer membrane', kind:'boundary', curve:{ d:'M 1662 353 '+outerShoulder, trim:[170,62], offset:-13, reverse:false } },
  { text:'Inner membrane', kind:'boundary', curve:{ d:'M 2052 1038 '+innerLowerRight, trim:[5,10], offset:-17, reverse:true } },
];

const orbit = { x:1690, y:742, rx:285, ry:258 };
const point = angle => {
  const t = angle * Math.PI / 180;
  return [orbit.x + orbit.rx * Math.cos(t), orbit.y + orbit.ry * Math.sin(t)];
};
const arc = (from, to) => 'M ' + point(from).join(' ') + ' A ' + [orbit.rx, orbit.ry, 0, 0, 1].join(' ') + ' ' + point(to).join(' ');

// Each node uses a world coordinate and an authored label anchor.
function node(x, y, dx, dy, anchor = 'middle', major = false, label) {
  return { x, y, dx, dy, anchor, major, label };
}
function cycleNode(angle, dx, dy, anchor, major) {
  return node(...point(angle), dx, dy, anchor, major);
}
export const nodes = {
  'glc.c': node(125, 381, 0, 33, 'middle', true),
  'g6p.c': node(332, 381, 3, 32, 'middle', true, 'Glucose|6-phosphate'),
  'f6p.c': node(545, 381, 0, 34, 'middle', true, 'Fructose|6-phosphate'),
  'fbp.c': node(818, 386, 58, -80, 'middle', true, 'Fructose|1,6-bisphosphate'),
  'dhap.c': node(994, 324, 19, -29, 'start', false, 'Dihydroxyacetone|phosphate'),
  'gap.c': node(975, 532, 22, 23, 'start', false, 'Glyceraldehyde|3-phosphate'),
  'bpg.c': node(763, 658, 9, 35, 'start', false, '1,3-Bisphosphoglycerate'),
  'pg3.c': node(545, 751, -22, -14, 'end'),
  'pg2.c': node(535, 919, -20, 10, 'end'),
  'pep.c': node(725, 1030, -7, 33),
  'pyr.c': node(964, 1045, 11, -25, 'middle', true),
  'pyr.i': node(1091, 1045, 0, -29, 'middle', false, 'Pyruvate'),
  'pyr.m': node(1239, 1031, -1, 34, 'middle', true),
  'lac.c': node(795, 1188, -12, 25, 'end', true),
  'ala.c': node(965, 1230, 0, 28, 'middle', true),
  'glu.c': node(1060, 1094, 2, 31),
  'akg.c': node(1059, 1206, 17, 8, 'start'),
  'pgl.c': node(543, 202, -34, -55, 'middle', false, '6-Phosphoglucono-|lactone'),
  'pgn.c': node(753, 202, 0, -53),
  'ru5p.c': node(1001, 202, -4, -65),
  'r5p.c': node(1199, 202, 27, -51, 'middle', true),
  'prpp.c': node(1428, 202, 0, 35, 'middle', true),
  'accoa.m': node(1239, 743, -20, -14, 'end', true),
  'oaa.m': cycleNode(180, 27, -21, 'start', true),
  'cit.m': cycleNode(225, -19, -20, 'end', true),
  'icit.m': cycleNode(270, 6, -35),
  'akg.m': cycleNode(315, 11, -55, 'start', true),
  'succoa.m': cycleNode(360, 19, 16, 'start'),
  'suc.m': cycleNode(405, 17, 14, 'start'),
  'fum.m': cycleNode(450, 0, 36),
  'mal.m': cycleNode(495, -14, 33, 'end')};

// A caption specifies a distance fraction and lateral offset along its reaction path.
// Extra paths describe branches of
// the same reaction. Coordinates can be edited independently of the chemical participants.
function line(from, to, d, caption, options = {}) {
  if (!d) {
    const a = nodes[from], b = nodes[to];
    d = 'M ' + a.x + ' ' + a.y + ' L ' + b.x + ' ' + b.y;
  }
  return { from, to, d, caption, ...options };
}
export const streets = {
  gk: line('glc.c','g6p.c',null,[0.49,-20]),
  pgi: line('g6p.c','f6p.c',null,[0.54,-24]),
  pfk: line('f6p.c','fbp.c','M 545 381 C 616 381 683 389 818 386',[0.49,-23]),
  fbpase: line('fbp.c','f6p.c','M 818 386 C 747 372 743 319 690 312 C 628 304 589 333 545 381',[0.53,-24]),
  ald: line('fbp.c','gap.c','M 818 386 C 874 384 897 388 920 408 C 950 435 972 475 975 532',[0.6,25],{
    junctions:[[921,409]], extra:[{d:'M 921 409 C 941 425 988 403 994 324',to:'dhap.c'}]}),
  tpi: line('dhap.c','gap.c','M 994 324 C 1070 362 1072 463 975 532',[0.52,-23]),
  gapdh: line('gap.c','bpg.c','M 975 532 C 952 580 858 650 763 658',[0.47,-26],{forwardInside:true}),
  pgk: line('bpg.c','pg3.c','M 763 658 C 668 660 582 684 545 751',[0.49,-27],{forwardInside:true}),
  pgm: line('pg3.c','pg2.c','M 545 751 C 512 801 505 872 535 919',[0.51,-25]),
  eno: line('pg2.c','pep.c','M 535 919 C 577 979 635 1026 725 1030',[0.51,23]),
  pk: line('pep.c','pyr.c','M 725 1030 C 810 1035 883 1048 964 1045',[0.57,19]),
  g6pd: line('g6p.c','pgl.c','M 332 381 C 339 302 399 240 471 215 C 491 208 518 203 543 202',[0.51,29]),
  pgls: line('pgl.c','pgn.c',null,[0.51,-22]),
  pgd: line('pgn.c','ru5p.c',null,[0.49,-24]),
  rpi: line('ru5p.c','r5p.c',null,[0.54,-28]),
  prs: line('r5p.c','prpp.c',null,[0.5,-22]),
  ldh: line('pyr.c','lac.c','M 964 1045 C 925 1060 907 1093 872 1130 C 850 1155 823 1170 795 1188',[0.53,-22],{forwardInside:true}),
  alt: line(null,null,'M 998 1115 L 998 1160',[0.57,24],{
    forwardInside:true,
    crossings:[[997,1093],[994,1180]],
    captionPath:'M 964 1045 C 982 1070 998 1100 998 1115 L 998 1160 C 998 1183 981 1210 965 1230',
    extra:[
      {from:'pyr.c',d:'M 964 1045 C 985 1068 998 1093 998 1115'},
      {from:'glu.c',d:'M 1060 1094 C 1031 1081 998 1085 998 1115'},
      {to:'ala.c',d:'M 998 1160 C 998 1183 981 1210 965 1230'},
      {to:'akg.c',d:'M 998 1160 C 998 1186 1027 1200 1059 1206'},
    ],
  }),
  vdac: line('pyr.c','pyr.i',null,[0.55,-18]),
  mpc: line('pyr.i','pyr.m','M 1091 1045 C 1138 1045 1188 1031 1239 1031',[0.59,-23],{at:.36}),
  pdh: line('pyr.m','accoa.m','M 1239 1031 C 1209 964 1203 829 1239 743',[0.46,27]),
  pc: line('pyr.m','oaa.m','M 1239 1031 C 1350 1009 1285 785 1405 742',[0.47,-31],{ at:.57}),
  cs: line('oaa.m','cit.m',arc(180,225),[0.52,-20],{captionBranch:1,
    extra:[{d:'M 1239 743 C 1273 689 1317 653 1404 646 C 1420 645 1421 646 1434 628',from:'accoa.m'}]}),
  aco: line('cit.m','icit.m',arc(225,270),[0.51,-22]),
  idh: line('icit.m','akg.m',arc(270,315),[0.56,-24]),
  ogdh: line('akg.m','succoa.m',arc(315,360),[0.53,25]),
  scs: line('succoa.m','suc.m',arc(360,405),[0.43,-25],{forwardInside:true}),
  sdh: line('suc.m','fum.m',arc(405,450),[0.51,26]),
  fum: line('fum.m','mal.m',arc(450,495),[0.48,-23],{forwardInside:true}),
  mdh: line('mal.m','oaa.m',arc(495,540),[0.49,-20],{forwardInside:true}),
};

// For dense reactions each label is positioned by hand and attached at the given
// proportion along the forward shaft, with an optional text alignment. The scope of an unqualified key is its reaction's compartment.
export const annotations = {
  gk: { atp:[174,434,.41], adp:[260,434,.54], h:[302,337,.65] },
  pfk: { atp:[623,460,.39], adp:[688,465,.46], h:[731,460,.59] },
  fbpase: { h2o:[758,264,.46], pi:[597,287,.64] },
  g6pd: { nadp:[329,284,.38,'end'], nadph:[399,214,.56], h:[457,184,.75] },
  pgls: { h2o:[594,251,.40], h:[710,257,.64] },
  pgd: { nadp:[805,269,.44], nadph:[906,258,.55], co2:[958,231,.68] },
  prs: { atp:[1243,256,.46], amp:[1351,255,.52], h:[1397,254,.62] },
  gapdh: { nad:[910,552,.39], pi:[876,572,.51], nadh:[818,581,.56], h:[763,613,.73] },
  pgk: { adp:[684,616,.44], atp:[596,648,.56] },
  eno: { h2o:[650,959,.38] },
  pk: { adp:[774,990,.41], h:[816,976,.50], atp:[900,985,.59] },
  ldh: { nadh:[850,1080,.65], h:[815,1092,.74], nad:[795,1131,.77] },
  mpc: { 'h.i':[1096,1085,.29], 'h.m':[1174,1090,.49] },
  pdh: { nad:[1173,963,.37], coa:[1179,928,.47,'end'], co2:[1183,796,.58], nadh:[1266,828,.62] },
  pc: { hco3:[1341,1034,.23], atp:[1373,977,.39], adp:[1381,858,.44], pi:[1361,815,.55], h:[1388,772,.67] },
  cs: { h2o:[1492,683,.52], coa:[1510,637,.57,'start'], h:[1512,585,.69] },
  idh: { nad:[1724,551,.38], co2:[1793,547,.50], nadh:[1880,558,.68] },
  ogdh: { coa:[2004,551,.38], nad:[2018,587,.54], co2:[2059,706,.65], nadh:[2050,723,.78] },
  scs: { gdp:[1906,776,.37], pi:[1857,773,.44], gtp:[1842,858,.55], coa:[1891,874,.69,'end'] },
  sdh: { fad:[1869,1000,.34], fadh2:[1817,1001,.46,'end'] },
  fum: { h2o:[1613,958,.49] },
  mdh: { nad:[1540,880,.34], nadh:[1488,765,.46], h:[1442,765,.68] }};
