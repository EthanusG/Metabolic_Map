import { trackerDepictions } from './tracker-relays.mjs';
const source = new URL('./tracker-structures.json', import.meta.url);
const fragments = new URL('./tracker-fragments.json', import.meta.url);
const runtime = new URL('./vendor/rdkit/RDKit_minimal.js', import.meta.url);
let database, fragmentDatabase, engine;
const drawings=new Map();

function loadEngine() {
  return engine ??= new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src=runtime.href;
    script.onload=()=>globalThis.initRDKitModule({locateFile:name=>new URL(name,runtime).href})
      .then(resolve,reject);
    script.onerror=()=>reject(Error('RDKit could not be loaded'));
    document.head.append(script);
  }).catch(error=>{ engine=undefined; throw error; });
}

export function loadMoleculeData() {
  return database ??= fetch(source).then(response=>{
    if (!response.ok) throw Error('Molecule data could not be loaded');
    return response.json();
  }).catch(error=>{ database=undefined; throw error; });
}

function fullStructureIndices(svg,entry) {
  if (!entry.shortAtoms) return svg;
  // RDKit uses abbreviated-molecule indices in the SVG. The validated maps
  // continue to refer to the full ChEBI structure.
  return svg.replace(/class='([^']+)'/g,(_,classes)=>"class='"+classes.replace(
    /\b(atom|bond)-(\d+)\b/g,(_label,kind,index)=>
      kind+'-'+((kind==='atom'?entry.shortAtoms:entry.shortBonds)[index] ?? 10000+Number(index)),
  )+"'");
}

function loadFragmentData() {
  return fragmentDatabase ??= fetch(fragments).then(response=>{
    if (!response.ok) throw Error('Fragment data could not be loaded');
    return response.json();
  }).catch(error=>{ fragmentDatabase=undefined; throw error; });
}

export async function renderMolecule(chemical,width) {
  const sourceEntry=chemical.startsWith('fragment:')?(await loadFragmentData())[chemical]:
    (await loadMoleculeData()).molecules[chemical];
  if (!sourceEntry) return null;
  const entry=trackerDepictions[chemical]?{...sourceEntry,...trackerDepictions[chemical]}:sourceEntry;
  const key=chemical+':'+width;
  if (!drawings.has(key)) {
    const rdkit=await loadEngine();
    if (!drawings.has(key)) {
      const mol=rdkit.get_mol(entry.shortMolblock || entry.molblock);
      if (!mol) throw Error('Invalid structure data');
      try {
        // RDKit emits an ellipse centered on each atom in drawing coordinates.
        // The tracker hides the ellipses and uses their centers for motion.
        const model=JSON.parse(mol.get_json()).molecules[0];
        const atoms=model.atoms.map((_,i)=>i);
        const rings=(model.extensions?.find(x=>x.name==='rdkitRepresentation')?.atomRings || [])
          .map(ring=>ring.map(i=>entry.shortAtoms?entry.shortAtoms[i]:i));
        const svg=mol.get_svg_with_highlights(JSON.stringify({
          width:entry.expanded?300:width,height:entry.expanded?185:148,clearBackground:false,fixedBondLength:32,
          minFontSize:11,maxFontSize:16,padding:.07,bondLineWidth:1.7,
          atomLabels:entry.shortLabels,
          atoms,circleAtoms:true,continuousHighlight:false,atomHighlightsAreCircles:true,
          atomColourPalette:{0:[.09,.12,.16],6:[.09,.12,.16],8:[.09,.12,.16],15:[.09,.12,.16],16:[.09,.12,.16]},
        }));
        if (!svg.includes('<svg')) throw Error('Structure could not be drawn');
        // The ellipses are only motion anchors. Hide them inside the markup
        // itself so no copy of the drawing can show the atom highlights.
        const hidden=svg.replace(/<ellipse\b[^>]*>/g,tag=>tag.replace(/\sstyle=("[^"]*"|'[^']*')/,' style="display:none"'));
        drawings.set(key,{svg:fullStructureIndices(hidden,entry),rings,abbreviation:entry.abbreviation,expanded:entry.expanded});
      } finally {
        mol.delete();
      }
    }
  }
  return drawings.get(key);
}
