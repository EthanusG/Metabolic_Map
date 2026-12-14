import { cellContext, conservation, pool, reactions, routes, reactionSteps } from './chemistry.mjs';
import { summarizeRoute } from './route-summary.mjs';
import { mapRouteLayout } from './map-route-layout.mjs';

const auxiliary = new Set([
  'atp','adp','amp','gtp','gdp','nad','nadh','nadp','nadph','q','qh2','coa','h','h2o','pi','co2','hco3',
]);
const isBackbone = id => !auxiliary.has(pool(id).chemical) || cellContext.transitChemicals?.includes(pool(id).chemical);
const indices = new WeakMap();

function buildIndex(network) {
  const bySubstrate=new Map(), predecessors=new Map();
  const geography=cellContext.geography;
  const layout=geography?.plateScale ? mapRouteLayout(geography,network) : null;
  for (const [id,reaction] of Object.entries(network)) {
    if (reaction.uncertain || reaction.symbolic) continue;
    const drawn=layout?.links(id);
    for (const direction of reaction.direction==='⇌'?[1,-1]:[1]) {
      const terms=Object.entries(reaction.terms).map(([p,n])=>[p,n*direction]);
      const inputs=terms.filter(([,n])=>n<0);
      const outputs=terms.filter(([,n])=>n>0);
      const connections=drawn
        ? drawn.map(link=>direction===1?link:{...link,from:link.to,to:link.from,
          fromStation:link.toStation,toStation:link.fromStation})
        : inputs.flatMap(([from])=>outputs.map(([to])=>({from,to})));
      for (const connection of connections) {
        const {from,to}=connection;
        const pairs=reaction.backbonePairs;
        if (pairs && (reaction.explicitBackbone || (isBackbone(from) && isBackbone(to))) && !pairs.some(
          ([a,b])=>direction===1?a===from && b===to:b===from && a===to,
        )) continue;
        if (!bySubstrate.has(from)) bySubstrate.set(from,[]);
        if (!predecessors.has(to)) predecessors.set(to,[]);
        bySubstrate.get(from).push({...connection,id,direction,terms,coefficient:-reaction.terms[from]*direction});
        predecessors.get(to).push(from);
      }
    }
  }
  return {bySubstrate,predecessors,layout};
}

function trace(path, from, to, bySubstrate, layout) {
  const branches=[], flow=[];
  const steps={};
  const inventory={[from]:1};
  const supplied={...inventory};
  const planned=new Set(path.map(({id})=>id));

  function run({id,direction,terms,from,coefficient,to,fromStation,toStation}) {
    const count=inventory[from]/coefficient;
    flow.push({id,count:count*direction,from,to,fromStation,toStation});
    steps[id]=(steps[id] || 0)+count*direction;
    for (const [p,n] of terms) {
      const rest=(inventory[p] || 0)+count*n;
      inventory[p]=Math.max(0,rest);
      if (rest<0) supplied[p]=(supplied[p] || 0)-rest;
    }
  }
  for (const [index,step] of path.entries()) {
    // Recover another backbone product of a split when it can feed the next
    // step through a single unused reaction (e.g. aldolase followed by TPI).
    const split=path[index-1]?.terms;
    if (split && isBackbone(step.from)) {
      for (const [product,n] of split) {
        if (n<=0 || product===step.from || product===from || product===to || !isBackbone(product)) continue;
        if (!(inventory[product]>0)) continue;
        const previous=path[index-1];
        let drawnBranch;
        const join=bySubstrate.get(product)?.find(candidate=>{
          if (candidate.to!==step.from || planned.has(candidate.id) || steps[candidate.id] ||
              !candidate.terms.filter(([,amount])=>amount<0).every(([substrate,amount])=>
                (inventory[substrate] || 0)>=-amount*inventory[product]/candidate.coefficient,
              )) return false;
          if (!layout) return true;
          if (!layout.follows(candidate,step)) return false;
          drawnBranch=bySubstrate.get(previous.from).find(branch=>
            branch.id===previous.id && branch.direction===previous.direction &&
            branch.to===product && branch.fromStation===previous.fromStation && layout.follows(branch,candidate),
          );
          return Boolean(drawnBranch);
        });
        if (!join) continue;
        if (drawnBranch) branches.push([drawnBranch,join,step]);
        run(join);
      }
    }
    run(step);
  }
  const summary=summarizeRoute(steps);
  if (!(summary.terms[from]<0 && summary.terms[to]>0) || supplied[to] ||
      Object.keys(conservation(summary.terms)).length) return null;
  const starting=Object.entries(supplied).flatMap(([id,amount])=>{
    const extra=amount-Math.max(0,-(summary.terms[id] || 0));
    return extra>0 && id!==from?[{...pool(id),n:extra}]:[];
  });
  return {from,to,steps,flow,starting,...summary,...(layout && {display:layout.display([path,...branches])})};
}

function stepSignature(steps) {
  return Object.entries(steps).sort(([a],[b])=>a.localeCompare(b)).map(([id,n])=>id+':'+n).join(',');
}

function curatedCofeeds(route, steps, net) {
  const available=Object.fromEntries(Object.entries(net).filter(([,n])=>n<0).map(([id,n])=>[id,-n]));
  const extra={...route.seeds};
  for (const [id,n] of Object.entries(extra)) available[id]=(available[id] || 0)+n;
  for (const [id,count] of Object.entries(steps)) {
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

function curatedPath(from,to,steps,bySubstrate,layout,required) {
  const queue=[{at:from,path:[],includesRequired:!required}], reached=new Set();
  for (const {at,path,includesRequired} of queue) {
    for (const step of bySubstrate.get(at) || []) {
      if (Math.sign(steps[step.id])!==step.direction || !layout.follows(path.at(-1),step)) continue;
      const next=[...path,step], included=includesRequired || step.id===required;
      if (step.to===to && included) return next;
      const key=[step.to,step.toStation,included].join('>');
      if (reached.has(key)) continue;
      reached.add(key);
      queue.push({at:step.to,path:next,includesRequired:included});
    }
  }
  return null;
}

function curatedDisplay(from,to,steps,bySubstrate,layout) {
  const primary=curatedPath(from,to,steps,bySubstrate,layout);
  if (!primary) return null;
  const paths=[primary], covered=new Set(primary.map(step=>step.id));
  for (const id of Object.keys(steps)) {
    if (covered.has(id)) continue;
    const branch=curatedPath(from,to,steps,bySubstrate,layout,id);
    if (!branch) return null;
    paths.push(branch);
    for (const step of branch) covered.add(step.id);
  }
  const plotted=paths.flat();
  const flow=Object.entries(steps).map(([id,count])=>{
    const {from,to,fromStation,toStation}=plotted.find(step=>step.id===id);
    return {id,count,from,to,fromStation,toStation};
  });
  return {display:layout.display(paths),flow};
}

export function findRoutes(from, to) {
  if (from===to) return [];
  if (!indices.has(reactions)) indices.set(reactions,buildIndex(reactions));
  const {bySubstrate,predecessors,layout}=indices.get(reactions);
  const distance=new Map([[to,0]]);
  const queue=[to];
  for (let i=0;i<queue.length;i++) {
    const target=queue[i];
    for (const previous of predecessors.get(target) || []) {
      if (distance.has(previous) || previous!==from && !isBackbone(previous)) continue;
      distance.set(previous,distance.get(target)+1);
      queue.push(previous);
    }
  }
  const matches=new Map();
  for (const entry of Object.values(routes)) {
    if (entry.from!==from || entry.to!==to || entry.summary===false) continue;
    const steps=reactionSteps(entry);
    if (Object.keys(steps).some(id=>reactions[id].uncertain)) continue;
    const summary=summarizeRoute(steps);
    if (!(summary.terms[from]<0 && summary.terms[to]>0) || Object.keys(conservation(summary.terms)).length) continue;
    const starting=curatedCofeeds(entry,steps,summary.terms);
    if (!starting) continue;
    const projection=layout && curatedDisplay(from,to,steps,bySubstrate,layout);
    if (layout && !projection) continue;
    matches.set(stepSignature(steps),{from,to,steps,starting,...summary,...projection});
  }
  if (!distance.has(from)) return [...matches.values()];
  const attempted=new Set();
  let budget=24000;
  const visited=new Set([from]);
  const used=new Set();
  const path=[];
  function walk(at, limit) {
    if (--budget<=0 || matches.size>=10) return;
    for (const step of bySubstrate.get(at) || []) {
      if (visited.has(step.to) || used.has(step.id) || !distance.has(step.to) ||
          (layout && !layout.follows(path.at(-1),step)) ||
          path.length+1+distance.get(step.to)>limit) continue;
      path.push(step);
      if (step.to===to) {
        const signature=path.map(({id,direction,to,fromStation,toStation})=>
          [id,direction,to,fromStation,toStation].join(':')).join(',');
        const result=attempted.has(signature)?null:trace(path,from,to,bySubstrate,layout);
        attempted.add(signature);
        if (result) {
          const key=stepSignature(result.steps);
          if (!matches.has(key)) matches.set(key,result);
        }
      } else {
        visited.add(step.to);
        used.add(step.id);
        walk(step.to,limit);
        used.delete(step.id);
        visited.delete(step.to);
      }
      path.pop();
    }
  }
  for (let limit=distance.get(from);limit<=Math.min(32,distance.get(from)+8) && budget>0 && matches.size<8;limit++) {
    walk(from,limit);
  }
  const burden=route=>Object.entries(route.terms).filter(([id,n])=>id!==from && n<0 &&
    isBackbone(id) && pool(id).formula.includes('C')).length;
  return [...matches.values()].sort((a,b)=>{
    const cofeeds=cellContext.id?burden(a)-burden(b):0;
    return cofeeds || a.stepCount-b.stepCount || a.starting.length-b.starting.length;
  });
}
