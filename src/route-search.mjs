import { cellContext, conservation, pool, reactions, routes, reactionSteps } from './chemistry.mjs';
import { summarizeRoute } from './route-summary.mjs';

import { hepaticSequences, followsFragment } from './hepatocyte-conversions.mjs';

const auxiliary = new Set([
  'atp','adp','amp','gtp','gdp','nad','nadh','nadp','nadph','q','qh2','coa','h','h2o','pi','co2','hco3',
]);
const hepaticCarriers=new Set(['etf','etfh2','carnitine','trx','trxox']);
function isBackbone(id) {
  const {chemical}=pool(id);
  return (!auxiliary.has(chemical) && !(cellContext.pools && hepaticCarriers.has(chemical))) ||
    cellContext.transitChemicals?.includes(chemical);
}
const indices = new WeakMap();

export function routeEligible(reaction) {
  return reaction.routing ? ['modeled','qualified-net'].includes(reaction.routing.eligibility)
    : !reaction.uncertain && !reaction.symbolic;
}

function buildIndex(network) {
  const bySubstrate=new Map(), predecessors=new Map();
  function insert(step) {
    const {from,to}=step;
    if (!bySubstrate.has(from)) bySubstrate.set(from,[]);
    if (!predecessors.has(to)) predecessors.set(to,[]);
    bySubstrate.get(from).push(step);
    predecessors.get(to).push(step);
  }
  if (cellContext.id==='liver') for (const step of hepaticSequences(routeEligible)) insert(step);
  for (const [id,reaction] of Object.entries(network)) {
    if (!routeEligible(reaction)) continue;
    for (const direction of reaction.direction==='⇌'?[1,-1]:[1]) {
      const terms=Object.entries(reaction.terms).map(([p,n])=>[p,n*direction]);
      const inputs=terms.filter(([,n])=>n<0);
      const outputs=terms.filter(([,n])=>n>0);
      const connections=reaction.routing
        ? reaction.routing.pairs.map(([a,b])=>direction===1?{from:a,to:b}:{from:b,to:a})
        : inputs.flatMap(([from])=>outputs.map(([to])=>({from,to})));
      for (const connection of connections) {
        const {from,to}=connection;
        const pairs=reaction.backbonePairs;
        if (pairs && (reaction.explicitBackbone || (isBackbone(from) && isBackbone(to))) && !pairs.some(
          ([a,b])=>direction===1?a===from && b===to:b===from && a===to,
        )) continue;
        insert({...connection,id,direction,terms,coefficient:-reaction.terms[from]*direction});
      }
    }
  }
  return {bySubstrate,predecessors};
}

function trace(path, from, to, bySubstrate) {
  const flow=[];
  const steps={};
  const inventory={[from]:1};
  const supplied={...inventory};
  const planned=new Set(path.flatMap(step=>step.events?.map(([id])=>id) || [step.id]));

  function multiply(scale) {
    for (const record of [steps,inventory,supplied]) for (const key of Object.keys(record)) record[key]*=scale;
    for (const step of flow) step.count*=scale;
  }
  function run({id,direction,terms,from,coefficient,to,events},count=inventory[from]/coefficient) {
    // Scale the entire trace to whole reaction events, including any
    // upstream splits. Do not round the amount of an individual step.
    if ((events || reactions[id].routing) && !Number.isInteger(count)) {
      const gcd=(a,b)=>b?gcd(b,a%b):a;
      multiply(coefficient/gcd(inventory[from],coefficient));
      count=inventory[from]/coefficient;
    }
    if (events) {
      for (const [key,n] of events) {
        // Oxidation ends and ketogenesis begins at the same reversible
        // C4 thiolase. Carry the existing acetoacetyl-CoA into the join.
        const prior=steps[key] && flow.find(event=>event.id===key);
        const net=(steps[key] || 0)+n*count;
        if (prior) flow.splice(flow.indexOf(prior),1);
        if (net) {
          steps[key]=net;
          flow.push({id:key,count:net});
        } else delete steps[key];
      }
    } else {
      flow.push({id,count:count*direction,from,to});
      steps[id]=(steps[id] || 0)+count*direction;
    }
    for (const [p,n] of terms) {
      const rest=(inventory[p] || 0)+count*n;
      inventory[p]=Math.max(0,rest);
      if (rest<0) supplied[p]=(supplied[p] || 0)-rest;
    }
  }
  for (const [index,step] of path.entries()) {
    if (cellContext.id==='liver') {
      // Reverse aldolase needs one GAP and one DHAP. Reserve half the
      // upstream triose for the join before running the isomerase.
      if (step.id==='tpi' && path[index+1]?.id==='ald' && path[index+1].direction<0) {
        if (inventory[step.from]%2) multiply(2);
        run(step,inventory[step.from]/2);
        continue;
      }
      if (step.id==='ald' && step.direction<0 && path[index-1]?.id!=='tpi' && path.length>1) {
        const other=step.from==='gap.c'?'dhap.c':'gap.c';
        const isomerase=bySubstrate.get(step.from)?.find(x=>x.id==='tpi' && x.to===other);
        if (isomerase && !planned.has('tpi') && !steps.tpi && !inventory[other]) {
          if (inventory[step.from]%2) multiply(2);
          run(isomerase,inventory[step.from]/2);
        }
      }
    }
    // Recover another backbone product of a split when it can feed the next
    // step through a single unused reaction (e.g. aldolase followed by TPI).
    const split=path[index-1]?.terms;
    if (split && isBackbone(step.from)) {
      for (const [product,n] of split) {
        if (n<=0 || product===step.from || product===from || product===to || !isBackbone(product)) continue;
        if (!(inventory[product]>0)) continue;
        const join=bySubstrate.get(product)?.find(candidate=>{
          if (candidate.events || candidate.to!==step.from || planned.has(candidate.id) || steps[candidate.id] ||
              !candidate.terms.filter(([,amount])=>amount<0).every(([substrate,amount])=>
                (inventory[substrate] || 0)>=-amount*inventory[product]/candidate.coefficient,
              )) return false;
          return true;
        });
        if (!join) continue;
        run(join);
      }
    }
    run(step);
  }
  // A complete acyl relay includes the free-carnitine return. Keep isolated
  // CACT queries open. The return is a separate, explicitly qualified step.
  for (const {id,count} of [...flow]) {
    const partner=reactions[id].returnStep;
    if (!partner || planned.has(partner)) continue;
    const [a,b]=reactions[partner].routing.pairs[0];
    if (a===to || b===from || !(supplied[b]>0 && inventory[a]>0)) continue;
    const leg=bySubstrate.get(a)?.find(x=>x.id===partner && x.to===b);
    if (leg) {
      run(leg,Math.min(count,supplied[b],inventory[a]));
      // Return the free carrier at the relay, not after an entire
      // oxidation sequence. Playback and seed checks use this order.
      const at=flow.findIndex(step=>step.id===id);
      const next=reactions[flow[at+1]?.id];
      const offset=next?.terms['carnitine.m']>0?2:1;
      flow.splice(at+offset,0,flow.pop());
    }
  }
  const summary=summarizeRoute(steps);
  if (!(summary.terms[from]<0 && summary.terms[to]>0) || supplied[to] ||
      Object.keys(conservation(summary.terms)).length) return null;
  // Check the expanded order too. A catalytic pool may be required
  // before it is recycled even when its net coefficient is zero.
  const ordered=Object.fromEntries(flow.map(({id})=>[id,steps[id]]));
  const starting=cellContext.pools ? startingPools({to},flow,summary.terms) :
    Object.entries(supplied).flatMap(([id,amount])=>{
      const extra=amount-Math.max(0,-(summary.terms[id] || 0));
      return extra>0 && id!==from?[{...pool(id),n:extra}]:[];
    });
  if (!starting) return null;
  const result={from,to,steps:ordered,flow,starting,...summary};
  if (cellContext.id==='liver') {
    // Discard a futile detour that synthesizes a fresh palmitate and
    // immediately shortens it again while tracing an existing acyl chain.
    if (steps.fasTE && steps.acs && steps.betaDehydrogenase &&
        flow.some(s=>s.id.endsWith('Thiolase') && s.id!=='betaThiolase' &&
          (s.id.startsWith('ole') || s.id.startsWith('lin') || s.id.startsWith('odd')))) return null;
    // A legitimate single turn is still useful for inspection. Identify
    // shortened chains left over so a fragment never outranks a full
    // conversion simply because fewer enzyme names are listed.
    const remaining=Object.keys(summary.terms).filter(p=>summary.terms[p]>0 &&
      bySubstrate.get(p)?.some(s=>s.events && s.to==='accoa.m') &&
      p!==to && flow.some(s=>s.id.endsWith('Thiolase') && reactions[s.id].terms[p]>0));
    if (remaining.length) result.residual=remaining;
  }
  return result;
}

function stepSignature(steps) {
  return Object.entries(steps).sort(([a],[b])=>a.localeCompare(b)).map(([id,n])=>id+':'+n).join(',');
}

function startingPools(route, flow, net) {
  const available=Object.fromEntries(Object.entries(net).filter(([,n])=>n<0).map(([id,n])=>[id,-n]));
  const extra={...route.seeds};
  for (const [id,n] of Object.entries(extra)) available[id]=(available[id] || 0)+n;
  for (const {id,count} of flow) {
    const reaction=reactions[id];
    if (!Number.isInteger(count) || (count<0 && reaction.direction!=='⇌')) return null;
    for (const [p,n] of Object.entries(reaction.terms)) {
      const remaining=(available[p] || 0)+count*n;
      if (remaining<0) {
        if (p===route.to) return null;
        extra[p]=(extra[p] || 0)-remaining;
      }
      available[p]=Math.max(0,remaining);
    }
  }
  return Object.entries(extra).map(([id,n])=>({...pool(id),n}));
}

export function findRoutes(from, to) {
  if (from===to) return [];
  if (!indices.has(reactions)) indices.set(reactions,buildIndex(reactions));
  const {bySubstrate,predecessors}=indices.get(reactions);
  const distance=new Map([[to,0]]);
  const queue=[to];
  for (let i=0;i<queue.length;i++) {
    const target=queue[i];
    for (const {from:previous,terminal} of predecessors.get(target) || []) {
      if (terminal && target!==to) continue;
      if (distance.has(previous) || previous!==from && !isBackbone(previous)) continue;
      distance.set(previous,distance.get(target)+1);
      queue.push(previous);
    }
  }
  const matches=new Map();
  for (const entry of Object.values(routes)) {
    if (entry.from!==from || entry.to!==to || entry.summary===false) continue;
    const steps=reactionSteps(entry);
    if (Object.keys(steps).some(id=>!routeEligible(reactions[id]))) continue;
    const summary=summarizeRoute(steps);
    if (!(summary.terms[from]<0 && summary.terms[to]>0) || Object.keys(conservation(summary.terms)).length) continue;
    const starting=startingPools(entry,Object.entries(steps).map(([id,count])=>({id,count})),summary.terms);
    if (!starting) continue;
    matches.set(stepSignature(steps),{from,to,steps,starting,curated:true,...summary});
  }
  const attempted=new Set();
  let budget=24000;
  const capacity=cellContext.id==='liver'?48:10;
  const visited=new Set([from]);
  const used=new Set();
  const path=[];
  function walk(at, limit) {
    if (--budget<=0 || matches.size>=capacity) return;
    for (const step of bySubstrate.get(at) || []) {
      if (matches.size>=capacity || budget<=0) break;
      if ((step.terminal && step.to!==to) || visited.has(step.to) || used.has(step.id) || !distance.has(step.to) ||
          path.length+1+distance.get(step.to)>limit) continue;
      if (cellContext.id==='liver' && !followsFragment(path,step)) continue;
      const keys=step.events?.map(([id])=>id).filter(id=>!used.has(id)) || [step.id];
      if (step.events?.some(([id,n])=>used.has(id) && !(id==='satC4Thiolase' && n<0))) continue;
      path.push(step);
      if (step.to===to) {
        const signature=path.map(({id,direction,to})=>[id,direction,to].join(':')).join(',');
        const result=attempted.has(signature)?null:trace(path,from,to,bySubstrate);
        attempted.add(signature);
        if (result) {
          const key=stepSignature(result.steps);
          if (!matches.has(key)) matches.set(key,result);
        }
      } else {
        visited.add(step.to);
        for (const key of keys) used.add(key);
        walk(step.to,limit);
        for (const key of keys) used.delete(key);
        visited.delete(step.to);
      }
      path.pop();
    }
  }
  const depth=cellContext.id==='liver'?56:32;
  for (let limit=distance.get(from);limit<=Math.min(depth,distance.get(from)+8) && budget>0 && matches.size<capacity;limit++) {
    walk(from,limit);
  }
  const carbonInputs=route=>Object.entries(route.terms).filter(([id,n])=>id!==from && n<0 &&
    isBackbone(id) && pool(id).formula.includes('C'));
  // Make the source of a shorter result visible before comparing yields.
  for (const route of matches.values()) if (cellContext.pools && !route.curated) {
    route.carbonInputs=carbonInputs(route).map(([id,n])=>({id,n:-n}));
  }
  const burden=route=>route.carbonInputs?.length ?? carbonInputs(route).length;
  return [...matches.values()].sort((a,b)=>{
    const cofeeds=cellContext.id?burden(a)-burden(b):0;
    // Prefer the full taught conversion over first-turn fragments or a
    // shortcut that consumes a downstream intermediate as an extra input.
    if (cellContext.id==='liver' && a.curated!==b.curated) return a.curated?-1:1;
    if (cellContext.id==='liver' && (a.stepCount===1 || b.stepCount===1)) return a.stepCount-b.stepCount || cofeeds;
    return cofeeds || Number(!!a.residual)-Number(!!b.residual) ||
      a.stepCount-b.stepCount || a.starting.length-b.starting.length;
  }).slice(0,10);
}
