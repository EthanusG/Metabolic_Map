import { pool, reactionSteps } from './chemistry.mjs';
import { mapRouteLayout } from './map-route-layout.mjs';
import { atomMapping } from './molecule-transition.mjs';

const tolerance=1e-8;
const solvents=new Set(['h','h2o','pi','ppi','co2','hco3']);
const carriers=new Set([...solvents,'coa','atp','adp','amp','gtp','gdp','nad','nadh','nadp','nadph','q','qh2','fad','fadh2']);

function trackedSide(terms,stations,endpoint) {
  const priority=new Set([...stations.map(({id})=>id),endpoint]);
  const visible=terms.filter(([id])=>priority.has(id) && (id===endpoint || !carriers.has(pool(id).chemical)));
  if (visible.length) return visible;
  const drawn=terms.filter(([id])=>priority.has(id));
  if (drawn.length) return drawn;
  const principal=terms.filter(([id])=>!carriers.has(pool(id).chemical));
  if (principal.length) return principal;
  const nonSolvents=terms.filter(([id])=>!solvents.has(pool(id).chemical));
  return nonSolvents.length?nonSolvents:terms;
}

function mappedBranches(terms, visible, opposite, side, otherSide) {
  // Preserve the map's focus and reveal co-products or co-substrates that
  // share a mapped molecular fragment with what the route already tracks.
  const visibleIds=new Set(visible.map(([id])=>id));
  const oppositeAtoms=new Set(opposite.flatMap(([id])=>otherSide[pool(id).chemical]?.atoms.filter(Boolean) || []));
  const extra=terms.filter(([id])=>{
    const {chemical}=pool(id);
    return !visibleIds.has(id) && !carriers.has(chemical) &&
      (side[chemical]?.atoms.filter(atom=>oppositeAtoms.has(atom)).length || 0)>=2;
  });
  return [...visible,...extra];
}

function mappedParticipants(side, terms, opposite, count) {
  const pools=new Map();
  for (const [id] of terms) {
    const {chemical}=pool(id);
    pools.set(chemical,pools.has(chemical)?null:id);
  }
  const participants=Object.entries(side).map(([part,details])=>{
    const chemical=details.chemical || part;
    // Net polymer equations count residues. The same pool can also supply
    // the representative chain on the other side of that equation.
    const id=pools.get(chemical) || (details.structure && !pools.has(chemical)?
      opposite.find(([id])=>pool(id).chemical===chemical)?.[0]:null);
    return id?{...pool(id),part,structure:details.structure,example:details.example,amount:Math.abs(count)}:null;
  });
  return participants.every(Boolean)?participants:null;
}

const depictionKey=({chemical,part,structure,amount})=>[part || chemical,structure || chemical,amount];

function sameParticipants(previous, next) {
  return JSON.stringify(previous.map(depictionKey))===JSON.stringify(next.map(depictionKey));
}

// Only match unambiguous instances of the same depicted structure. A pair
// of identical copies from a reaction has no stable identity across steps.
function matchingMolecules(previous, next, predicate) {
  const candidates=next.map(target=>previous.flatMap((source,index)=>
    (source.structure || source.chemical)===(target.structure || target.chemical) &&
    predicate(source,target)?[index]:[]));
  return candidates.flatMap((matches,index)=>{
    if (matches.length!==1) return [];
    const [source]=matches;
    return candidates.some((other,j)=>j!==index && other.includes(source))?[]:[[source,index]];
  });
}

function samePool(a,b) {
  return a.id===b.id;
}

export function carriedMoleculePairs(previous, next) {
  if (next.before) return matchingMolecules(previous.molecules,next.molecules,samePool);
  const reactingPools=new Set([...(next.inputs || []),...(next.outputs || [])].map(([id])=>id));
  const unaffected=(a,b)=>samePool(a,b) && !reactingPools.has(a.id);
  const transported=(a,b)=>next.kind==='Transport' && a.chemical===b.chemical && next.chemicals[a.chemical]===0;
  return matchingMolecules(previous.molecules,next.molecules,(a,b)=>unaffected(a,b) || transported(a,b));
}

function retainSlots(previous, next) {
  const slots=Array(next.length);
  const used=new Set();
  for (const [from,to] of matchingMolecules(previous,next,samePool)) {
    if (from>=slots.length) continue;
    slots[from]=next[to];
    used.add(to);
  }
  const newcomers=next.filter((_,index)=>!used.has(index));
  return Array.from(slots,entry=>entry || newcomers.shift());
}

function projectedSteps(route,profile) {
  const {geography,reactions}=profile, {nodes,streets,representatives}=geography;
  const layout=mapRouteLayout(geography,reactions);
  const keyAt=station=>nodes[station]?.pool || station;
  const flow=route.flow || Object.entries(reactionSteps(route)).map(([id,count])=>({id,count}));
  return flow.filter(({count})=>Math.abs(count)>tolerance).map((step,index)=>{
    const {id,count}=step;
    const r=reactions[id], road=representatives?.[id] || id;
    const street=streets[road];
    const forward=layout.links(id);
    const connected=forward.flatMap(({from,to,fromStation,toStation})=>[
      {id:from,station:fromStation},{id:to,station:toStation},
    ]);
    const parts=street?[street,...(street.extra || [])]:[];
    const stations=[...connected,...parts.flatMap(({from,to})=>[from,to].filter(Boolean)
      .map(station=>({id:keyAt(station),station})))];
    const terms=Object.entries(r.terms);
    const chemicals={};
    for (const [id,n] of terms) {
      const key=pool(id).chemical;
      chemicals[key]=(chemicals[key] || 0)+n;
    }
    const consumes=terms.filter(([,n])=>n*count<0), produces=terms.filter(([,n])=>n*count>0);
    const primaryInputs=trackedSide(consumes,stations,step.from || (index===0?route.from:null));
    const primaryOutputs=trackedSide(produces,stations,step.to || (index===flow.length-1?route.to:null));
    const allowAtomMapping=profile.id==='liver';
    const mapping=atomMapping({...step,chemicals,allowAtomMapping});
    const inputMolecules=mapping?.explicit?mappedParticipants(mapping.before,consumes,produces,count):null;
    const outputMolecules=mapping?.explicit?mappedParticipants(mapping.after,produces,consumes,count):null;
    const explicit=inputMolecules && outputMolecules?{before:inputMolecules,after:outputMolecules}:null;
    const inputs=explicit?consumes.filter(([id])=>explicit.before.some(molecule=>molecule.id===id)):
      mapping && !mapping.explicit?mappedBranches(consumes,primaryInputs,primaryOutputs,mapping.before,mapping.after):primaryInputs;
    const outputs=explicit?produces.filter(([id])=>explicit.after.some(molecule=>molecule.id===id)):
      mapping && !mapping.explicit?mappedBranches(produces,primaryOutputs,primaryInputs,mapping.after,mapping.before):primaryOutputs;
    function stationList(side,preferred) {
      return [...new Set([preferred,...stations.filter(({id})=>side.some(([p])=>p===id))
        .map(({station})=>station),...side.map(([id])=>id)].filter(station=>nodes[station]))];
    }
    const kind=r.tone==='transport'?'Transport':(explicit?.after.length || outputs.length)>1?'Split':(explicit?.before.length || inputs.length)>1?'Merge':'';
    return {...step,road,kind,inputs,outputs,chemicals,explicit,allowAtomMapping,ordinal:index+1,
      stations:stationList(primaryOutputs,step.toStation),inputsOnMap:stationList(primaryInputs,step.fromStation)};
  });
}

export function moleculeItinerary(route,profile) {
  const steps=projectedSteps(route,profile), total=steps.length;
  const inventory=new Map(), remaining=new Map(), frames=[];
  for (const {inputs} of steps) for (const [id] of inputs) remaining.set(id,(remaining.get(id) || 0)+1);
  const snapshot=ids=>[...new Set(ids)].flatMap(id=>{
    const amount=inventory.get(id) || 0;
    return amount>tolerance?[{...pool(id),amount}]:[];
  });
  for (const step of steps) {
    const {inputs,outputs,count,ordinal,explicit}=step;
    const previous=frames.at(-1)?.molecules || [];
    const shown=new Set(previous.map(item=>item.id));
    const mapping=atomMapping(step);
    const missingMappedInput=inputs.some(([id])=>mapping?.before[pool(id).chemical] && !shown.has(id));
    const explicitBefore=explicit && retainSlots(previous,explicit.before);
    const requiresStart=explicit?!sameParticipants(previous,explicitBefore):
      previous.some(molecule=>molecule.part) || !previous.length || !inputs.some(([id])=>shown.has(id)) || missingMappedInput;
    if (requiresStart) {
      for (const [id,n] of inputs) inventory.set(id,Math.max(inventory.get(id) || 0,-n*count));
      frames.push({before:true,ordinal,total,count,road:step.road,stations:step.inputsOnMap,
        beforeDetails:mapping?.before,bondOnly:mapping?.bondOnly,
        molecules:explicitBefore || retainSlots(previous,snapshot(inputs.map(([id])=>id)))});
    }
    for (const [id,n] of inputs) {
      inventory.set(id,Math.max(0,(inventory.get(id) || 0)+n*count));
      remaining.set(id,remaining.get(id)-1);
    }
    for (const [id,n] of outputs) inventory.set(id,(inventory.get(id) || 0)+n*count);
    const carry=[...inventory.keys()].filter(id=>remaining.get(id)>0 && (shown.has(id) || inputs.some(([p])=>p===id)));
    const products=explicit?.after || snapshot([...outputs.map(([id])=>id),...carry]);
    frames.push({...step,total,molecules:retainSlots(frames.at(-1)?.molecules || previous,products)});
  }
  return frames;
}
