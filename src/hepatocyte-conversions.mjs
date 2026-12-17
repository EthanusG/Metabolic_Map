// Additional ways to traverse the *existing* signed sequences. Search can
// enter e.g. a complete oxidation at an internal pool. Each use expands back
// into individual model steps before reporting a route, yield or animation.
import { reactionSteps, reactions, routes, sumSteps } from './chemistry.mjs';

export function hepaticSequences(eligible) {
  const sequences=new Map();
  function add(from,to,steps,terminal=false) {
    const events=Object.entries(steps);
    if (!events.length || events.some(([id,n])=>!reactions[id] || !eligible(reactions[id]) ||
        !Number.isInteger(n) || !n || (n<0 && reactions[id].direction!=='⇌'))) return;
    const net=sumSteps(steps);
    if (!(net[from]<0 && net[to]>0)) return;
    const id='@'+from+'>'+to;
    sequences.set(id,{id,from,to,terminal,events,terms:Object.entries(net),coefficient:-net[from],direction:1});
  }
  for (const key of ['cycle','fattySynthesis','sterolFromAcetyl','citrateMalateRelay','ketogenesis']) {
    const route=routes[key];
    if (route) add(route.from,route.to,reactionSteps(route));
  }

  // An intermediate on the shared FAS ring requires one malonyl load
  // for every condensation already visited, not seven for every query.
  if (routes.fattySynthesis) {
    const prefix={};
    for (const [id,n] of Object.entries(reactionSteps(routes.fattySynthesis))) {
      if (id==='fasTE') break;
      prefix[id]=['acc','fasMal'].includes(id)?0:n;
      const r=reactions[id];
      if (r?.terms['malacp.c']<0) {
        prefix.acc-=r.terms['malacp.c']*n;
        prefix.fasMal=prefix.acc;
      }
      if (r && prefix.acc) add('accoa.c',r.routing.pairs[0][1],prefix,true);
    }
  }

  if (routes.ketogenesis) {
    const prefix={};
    for (const [id,n] of Object.entries(reactionSteps(routes.ketogenesis))) {
      prefix[id]=n;
      if (id==='hmgcl' || id==='bdh' || id==='bhbM') {
        const product=reactions[id]?.routing.pairs[0][1];
        if (product) add('accoa.m',product,prefix);
      }
    }
  }
  // The citrate carrier returns malate. MDH2 regenerates matrix OAA.
  // Keep the compartment-specific NAD pools and the ATP cost of ACL.
  if (routes.citrateMalateRelay) {
    add('accoa.m','accoa.c',{cs:1,...reactionSteps(routes.citrateMalateRelay),mdh:1});
  }

  // Only residues downstream of the specified acyl intermediate belong
  // to its oxidation. Keep CPT, CACT and the carnitine return separate.
  for (const key of ['beta','oddBeta','unsaturatedMono','unsaturatedPoly']) {
    if (!routes[key]) continue;
    const entries=Object.entries(reactionSteps(routes[key]));
    const first=entries.findIndex(([id])=>id==='carnReturn')+1;
    for (let i=first;i<entries.length-1;i++) {
      const r=reactions[entries[i][0]];
      const from=r?.routing.pairs[0]?.[0];
      if (!from) continue;
      const tail=Object.fromEntries(entries.slice(i));
      add(from,'accoa.m',tail);
      if (key==='oddBeta') add(from,'prcoa.m',tail);
    }
  }
  return sequences.values();
}

// An input may enter a larger molecule without contributing to *every*
// product of its subsequent cleavage. These guards preserve the relevant
// fragment across intervening steps, including membrane transfers. They
// do not assign isotope positions or change the equations of those steps.
export function followsFragment(path,{id,to}) {
  if (!path.length) return true;
  const previous=path.at(-1);
  // Withdrawing a cycle intermediate made from a supplied OAA is not
  // a net gluconeogenic exit from acetyl-CoA. Propionyl entry is separate.
  if (['pckc','pckm','me1'].includes(id) && path.some(x=>x.id==='cs' && x.from==='accoa.m')) return false;
  if (id==='acl' || id==='@cit.m>accoa.c') {
    const entry=path.find(x=>x.id==='cs');
    if (entry && (entry.from==='accoa.m')!==(to==='accoa.c')) return false;
  }
  if (id==='cpt2' || id.endsWith('CPT2')) {
    const loading=path.find(x=>x.id==='cpt1' || x.id.endsWith('CPT1'));
    if (loading && (loading.from==='carnitine.c')!==(to==='carnitine.m')) return false;
  }
  // The carbon of ornithine returns to ornithine. ASL releases the
  // aspartate skeleton as fumarate and retains its amino N in arginine.
  if (id==='asl' && to==='fum.c' && previous.id==='ass1' && previous.from==='citrulline.c') return false;
  if (id==='arg1') {
    const entry=path.find(x=>x.id==='otc');
    if (entry && (entry.from==='orn.m')!==(to==='orn.c')) return false;
    const donor=path.find(x=>x.id==='ass1' && x.from==='asp.c');
    if (donor && (to==='orn.c' || path.some(x=>x.id==='astm' && x.from==='oaa.m'))) return false;
  }
  if (id==='ceh' && previous.id==='soat') {
    return (previous.from==='palmcoa.c')===(to==='fatty.c');
  }
  // CMP in these transfers comes from CTP, not from the glycerolipid
  // or the head group that entered its activated form.
  if ((to==='cmp.c' || to==='cmp.m') && ['cds','tamm41','pcyt1','pcyt2'].includes(previous.id)) return false;
  if (id==='ptdss1' || id==='ptdss2' || id==='sgms') {
    if (previous.id==='chpt' || previous.id==='ept') {
      const head=previous.from!=='dag.c';
      return head===(to==='choline.c' || to==='ethanolamine.c' || to==='sm16.c');
    }
  }
  if (['atgl','hsl','mgl'].includes(id)) {
    const entry=path.find(x=>['gpat','agpat','dgat'].includes(x.id));
    if (entry?.from==='glycerol3p.c' && to==='fatty.c') return false;
    if (entry?.from==='palmcoa.c' && to==='glycerol.c') return false;
  }
  return true;
}
