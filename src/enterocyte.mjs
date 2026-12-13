import { additionalChemicals } from './chemistry.mjs';
import { profile, outline, region, place, roads, pathway, smoothCorridor } from './network.mjs';

const source = 'S14 · Dietary carbohydrate; S17 · Dietary lipid; S21 and S23 · Lipoproteins';
const digestion = 'https://reactome.org/content/detail/R-HSA-8935690';
const [cat, ana, tr] = ['cat','ana','transport'];

for (const [id, name, formula, charge, color] of [
  ['lactose','Lactose','C12H22O11',0,'sugar'],
  ['sodium','Na⁺','Na',1,'intermediate'],
  ['potassium','K⁺','K',1,'intermediate'],
]) additionalChemicals[id] = { id, name, formula, charge, color, aliases:'' };

export function enterocyte() {
  const view = profile('enterocyte','Human intestinal enterocyte',source,{
    extent:[-100,-120,2960,1590],respiratoryCredit:false,
  });
  outline(view,'cell-boundary','M 793 120 C 996 11 1946 2 2245 135 C 2418 212 2414 482 2411 733 C 2409 1073 2369 1344 2149 1416 C 1885 1503 1049 1455 776 1385 C 676 1360 653 1239 660 1052 C 664 829 654 663 660 452 C 664 267 657 181 793 120 Z');
  outline(view,'er','M 1606 1042 C 1794 976 2062 994 2191 1105 C 2251 1156 2203 1237 2103 1288 C 1951 1365 1763 1310 1639 1260 C 1537 1218 1517 1075 1606 1042 Z');
  region(view,'er',[1606,1042,2191,1300],'ER',1920,1245);
  region(view,'c',[690,106,2365,1390],'CYTOSOL',1505,231);
  region(view,'gut',[0,50,660,1400],'INTESTINAL LUMEN',353,190);
  region(view,'b',[2400,60,2890,960],'BLOOD-FACING SPACE',2630,215);
  place(view,{
    'sucrose.gut':[165,444,0,-27,'middle',true], 'maltose.gut':[324,254,0,-26],
    'lactose.gut':[159,598,0,28], 'glc.gut':[469,379,0,-27,'middle',true],
    'fructose.gut':[504,501,0,27], 'galactose.gut':[505,635,0,28],
    'glc.c':[1010,376,0,-27], 'fructose.c':[1110,505,0,-27], 'galactose.c':[1170,637,0,27],
    'glc.b':[2715,375,0,-26,'middle',true,'Glucose to portal blood'],
    'fructose.b':[2715,504,0,-26], 'galactose.b':[2715,637,0,27],
    'sodium.c':[1420,744,0,-26], 'sodium.b':[2650,746,0,-27],
    'potassium.b':[2670,840,0,29], 'potassium.c':[1390,845,0,26],
    'tag.gut':[100,1045,0,-29,'middle',true,'Dietary triacylglycerol'],
    'mag.gut':[480,1025,0,-30], 'fatty.gut':[488,1215,0,30],
    'mag.c':[1110,1040,0,-27], 'fatty.c':[1000,1190,0,27],
    'palmcoa.c':[1300,1220,0,30], 'dag.c':[1530,1080,0,-28],
    'tag.c':[1865,1150,0,-28,'middle',true], 'tag.lymph':[2660,1190,0,29,'middle',true,'Chylomicron TAG cargo'],
  });
  roads(view,[
    ['sucrase','Brush-border sucrase','gut',cat,'sucrose.gut','glc.gut','sucrose:-1 glc:1 fructose:1',{
      junction:[320,453],outs:['fructose.gut'],url:digestion,
    }],
    ['maltase','Brush-border maltase','gut',cat,'maltose.gut','glc.gut','maltose:-1 glc:2',{url:digestion}],
    ['lactase','Brush-border lactase','gut',cat,'lactose.gut','galactose.gut','lactose:-1 galactose:1 glc:1',{
      junction:[296,592],outs:['glc.gut'],bend:22,url:digestion,
    }],
    ['sgltGlucose','SGLT1 · sodium–glucose cotransport','pm',tr,'glc.gut','glc.c',
      'glc.gut:-1 sodium.gut:-2 glc.c:1 sodium.c:2',{short:'SGLT1',solvent:false}],
    ['sgltGalactose','SGLT1 · sodium–galactose cotransport','pm',tr,'galactose.gut','galactose.c',
      'galactose.gut:-1 sodium.gut:-2 galactose.c:1 sodium.c:2',{short:'SGLT1',solvent:false}],
    ['glut5','Glucose transporter 5 · fructose uptake','pm',tr,'fructose.gut','fructose.c',
      'fructose.gut:-1 fructose.c:1',{short:'GLUT5',reverse:true}],
    ['glut2Glucose','Portal glucose transport','pm',tr,'glc.c','glc.b','glc.c:-1 glc.b:1',{short:'GLUT2',reverse:true}],
    ['glut2Fructose','Portal fructose transport','pm',tr,'fructose.c','fructose.b','fructose.c:-1 fructose.b:1',{short:'GLUT2',reverse:true}],
    ['glut2Galactose','Portal galactose transport','pm',tr,'galactose.c','galactose.b','galactose.c:-1 galactose.b:1',{short:'GLUT2',reverse:true}],
    ['nak','Basolateral sodium–potassium ATPase','pm',tr,'sodium.c','sodium.b',
      'sodium.c:-3 potassium.b:-2 atp.c:-1 h2o.c:-1 sodium.b:3 potassium.c:2 adp.c:1 pi.c:1 h.c:1',{
        short:'Na⁺/K⁺ ATPase',parallel:[['potassium.b','potassium.c']],
        pairs:[['sodium.c','sodium.b'],['potassium.b','potassium.c']],solvent:false,
        description:'Three sodium ions leave and two potassium ions enter per ATP hydrolyzed. This pump maintains the sodium gradient used by SGLT1.',
    }],
    ['pancreaticLipase','Pancreatic triacylglycerol lipase','gut',cat,'tag.gut','mag.gut','tag:-1 mag:1 fatty:2',{
      junction:[280,1044],outs:['fatty.gut'],short:'Pancreatic lipase',url:digestion,
      description:'Luminal lipase and colipase release two fatty acids and a 2-monoacylglycerol from a triacylglycerol.',
    }],
    ['magPassage','Monoacylglycerol uptake','pm',tr,'mag.gut','mag.c','mag.gut:-1 mag.c:1',{
      description:'Follows an absorbed monoacylglycerol after delivery from mixed micelles to the apical membrane.',
    }],
    ['fattyPassage','Long-chain fatty acid uptake','pm',tr,'fatty.gut','fatty.c','fatty.gut:-1 fatty.c:1',{
      description:'Net uptake from the luminal mixed micelle pool. Individual delivery mechanisms are grouped.',
    }],
    ['activateDietary','Long-chain acyl-CoA synthetase','c',ana,'fatty.c','palmcoa.c',
      'fatty:-1 coa:-1 atp:-1 palmcoa:1 amp:1 ppi:1',{short:'Acyl-CoA synthetase'}],
    ['mgat','Monoacylglycerol acyltransferase','c',ana,'mag.c','dag.c',
      'mag:-1 palmcoa:-1 dag:1 coa:1',{short:'MGAT2',url:'https://pubmed.ncbi.nlm.nih.gov/24784138/'}],
    ['dgat','Diacylglycerol acyltransferase','c',ana,'dag.c','tag.c',
      'dag:-1 palmcoa:-1 tag:1 coa:1',{short:'DGAT',junction:[1665,1100],ins:['palmcoa.c']}],
    ['cmRelease','Chylomicron triacylglycerol secretion','pm',tr,'tag.c','tag.lymph',
      'tag.c:-1 tag.lymph:1',{short:'Chylomicron secretion',url:digestion,
        description:'Follows representative TAG cargo through apoB-48 and MTP-dependent assembly and export into lymph.',
    }],
  ],source);
  pathway(view,'gutSugars','Sucrose digestion and glucose absorption','sucrose.gut','glc.b',
    {sucrase:1,sgltGlucose:1,glut2Glucose:1},{
      region:'Intestinal lumen, enterocyte and portal blood',landmark:[1460,318,'HEXOSE ABSORPTION'],
      note:'Glucose transport consumes the sodium gradient. The physiology of maintaining the gradient is shown separately at the basolateral membrane.',
    });
  pathway(view,'gutLipid','Dietary triacylglycerol to chylomicron cargo','tag.gut','tag.lymph',{
    pancreaticLipase:1,magPassage:1,fattyPassage:2,activateDietary:2,mgat:1,dgat:1,cmRelease:1,
  },{
    tone:ana,region:'Intestinal lumen, enterocyte and lymph',landmark:[1240,957,'DIETARY LIPID ABSORPTION'],
    note:'Triacylglycerol is digested and reassembled. The endpoint is lipid cargo in lymph. Hepatic remnant uptake begins after secretion and remodeling in circulation.',
  });
  smoothCorridor(view,['magPassage','mgat','dgat','cmRelease']);
  return view;
}
