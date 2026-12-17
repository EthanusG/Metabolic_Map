import { cellContext, pool, reactions } from './chemistry.mjs';
import { projectRoute } from './map-route-layout.mjs';
import { findRoutes } from './route-search.mjs';
import { formatATP, signedAmount } from './route-summary.mjs';
import { dismissSuggestions, showSuggestions, handleSuggestionKey } from './suggestions.mjs';

const fields = ['from','to'];
const title = field => field==='from'?'From':'To';

export function createDirections(panel, { escape, normalize, icon, highlight, track }) {
  let values={from:'',to:''};
  let routes=[], active=-1, query='', message='';
  let pools, byId;
  function loadPools() {
    pools=[...new Set(Object.values(reactions).flatMap(r=>Object.keys(r.terms)))].map(id=>{
      const {name,location,chemical,aliases='',color}=pool(id);
      const label=name+' · '+location;
      const exact=[label,name,id,chemical,...aliases.split(/\s+/)].map(normalize);
      return {id,name,location,label,exact,color,index:normalize([label,aliases,id].join(' '))};
    }).sort((a,b)=>a.name.localeCompare(b.name) || a.location.localeCompare(b.location));
    byId=new Map(pools.map(p=>[p.id,p]));
  }
  loadPools();

  function candidates(value) {
    const key=normalize(value);
    if (!key) return [];
    // Qualified labels and model IDs take precedence over alias words.
    const qualified=pools.filter(p=>p.exact[0]===key || p.exact[2]===key);
    if (qualified.length) return qualified;
    const words=key.split(/[\s·]+/).filter(Boolean);
    const exact=pools.filter(p=>p.exact.includes(key));
    return exact.length?exact:pools.filter(p=>words.every(word=>p.index.includes(word)));
  }
  function cardEntry({name,location},amount) {
    const symbol=name.includes(' ')?'':' route-card-symbol';
    return '<span class="route-card-entry'+symbol+'"><span>'+escape(name)+'</span><span>'+
      '<span class="quantity">'+escape(amount)+' ·</span> <span>'+escape(location)+'</span></span></span>';
  }
  function cards() {
    if (!routes.length) return '';
    return '<h3 class="section-title">Routes</h3><div class="route-cards">'+routes.map((route,i)=>{
      const selected=i===active;
      const stepLabel=route.stepCount+' '+(route.stepCount===1?'step':'steps');
      const inputs=route.carbonInputs || [];
      // A required input such as UTP may already be in the carrier ledger.
      // Show that pool once, keeping its amount and compartment together.
      const ledger=route.ledger.filter(item=>!inputs.some(({id,n})=>id===item.id && n===-item.n))
        .map(item=>cardEntry(item,signedAmount(item.n))).join('');
      const noCarriers=route.ledger.length?'':'<span>No net change in tracked energy or redox carriers</span>';
      const required=inputs.map(({id,n})=>cardEntry(pool(id),n+'×')).join('');
      const notes=[];
      if (route.residual?.length) notes.push('Remaining chain · '+route.residual.map(id=>pool(id).name).join(', '));
      if (route.qualified?.length) notes.push('Includes qualified net transfer');
      if (route.display?.details.length) notes.push(route.display.details.length+(route.display.details.length===1?' step':' steps')+' in details only');
      const starting=route.starting.map(({name,n,location})=>
        escape(n+'× '+name+' · '+location),
      ).join('<br>');
      return '<article class="route-card"'+(selected?' data-current':'')+'>'+
        '<button type="button" class="route-choice" data-route-choice="'+i+'" aria-pressed="'+selected+'"'+
        ' aria-label="Route '+(i+1)+', '+stepLabel+'" aria-describedby="route-summary-'+i+'">'+
        '<span class="route-card-heading"><strong>'+stepLabel+'</strong></span>'+
        '<span class="route-card-summary" id="route-summary-'+i+'">'+
        (route.atpEquivalent?'<span class="route-card-energy">'+escape(formatATP(route.atpEquivalent))+' ATP equivalents</span>':'')+
        (ledger?'<span class="route-card-ledger">'+ledger+'</span>':noCarriers)+
        (required?'<span class="route-card-requires"><strong>Also requires</strong>'+
          '<span class="route-card-ledger">'+required+'</span></span>':'')+
        (notes.length?'<span class="route-card-note">'+escape(notes.join(' · '))+'</span>':'')+'</span>'+
        '</button><button type="button" class="route-info icon" data-track-route="'+i+
        '" aria-label="Track molecules for route '+(i+1)+'" title="Molecule Tracker">'+icon('legend')+'</button>'+
        '<button type="button" class="route-reaction-toggle" data-disclosure aria-expanded="false" aria-controls="route-conversion-'+i+'">'+
        icon('next')+'<span>Net reaction</span></button>'+
        '<div class="route-conversion disclosure-panel" id="route-conversion-'+i+'" inert><div class="disclosure-clip">'+
        '<div class="route-conversion-body"><div class="equation">'+escape(route.netEquation)+'</div>'+
        (starting?'<h4>Additional starting pools</h4><div>'+starting+'</div>':'')+
        '</div></div></div></article>';
    }).join('')+'</div>';
  }
  function render() {
    return '<form id="direction-form"><div class="endpoint-group">'+fields.map(field=>
      '<div class="endpoint"><div class="endpoint-field">'+
      '<label for="direction-'+field+'" class="endpoint-marker">'+icon('plus')+
      '<span class="sr-only">'+title(field)+'</span></label>'+
      '<input type="text" name="'+field+'" id="direction-'+field+'" value="'+escape(values[field])+
      '" placeholder="'+title(field)+'" autocomplete="off" spellcheck="false" role="combobox"'+
      ' aria-autocomplete="list" aria-controls="choices-'+field+'" aria-expanded="false" aria-describedby="direction-result"></div>'+
      '<ul class="grouped-list suggestion-list endpoint-options" id="choices-'+field+'" role="listbox" aria-label="'+title(field)+' pools" hidden></ul></div>',
    ).join('')+'</div><button class="action" type="submit">Find routes</button></form>'+
      '<div id="direction-result" role="status">'+escape(message)+'</div><section id="direction-routes">'+cards()+'</section>';
  }
  function reset() {
    routes=[];
    active=-1;
    query='';
    message='';
  }
  function drawResults() {
    panel.querySelector('#direction-routes').innerHTML=cards();
    panel.querySelector('#direction-result').textContent=message;
  }
  function calculate(form) {
    const endpoints=[];
    for (const field of fields) dismissSuggestions(form.elements[field]);
    for (const field of fields) {
      const input=form.elements[field];
      const options=candidates(input.value);
      if (options.length===1) {
        endpoints.push(options[0].id);
        continue;
      }
      reset();
      const choice=new Set(options.map(p=>p.name)).size===1?'compartment':'metabolite pool';
      message=options.length?'Choose a '+choice+' for '+title(field)+'.'
        :input.value.trim()?'No metabolite pool matches the '+title(field)+' field.':'Enter a metabolite in the '+title(field)+' field.';
      input.setAttribute('aria-invalid','true');
      input.focus();
      suggest(input);
      drawResults();
      highlight();
      return;
    }
    const [from,to]=endpoints;
    const key=endpoints.join(' ');
    if (key===query) {
      highlight();
      return;
    }
    query=key;
    routes=findRoutes(from,to);
    const geo=cellContext.geography;
    if (geo?.plateScale) for (const route of routes) {
      route.display=projectRoute(geo,reactions,route.steps,from,to);
    }
    active=routes.length?0:-1;
    message=routes.length?'':from===to?'Choose two different metabolite pools.':'No eligible route found between these pools.';
    drawResults();
    highlight();
  }
  const fieldFor=event=>event.target.closest('#direction-form input[role="combobox"]');
  function suggest(input, hideExact = false) {
    const listId=input.getAttribute('aria-controls');
    for (const openInput of input.form.querySelectorAll('input[aria-expanded="true"]')) {
      if (openInput!==input) dismissSuggestions(openInput);
    }
    const matches=candidates(input.value);
    if (hideExact && matches.length===1 && matches[0].exact.includes(normalize(input.value))) {
      dismissSuggestions(input);
      return;
    }
    showSuggestions(input,matches.slice(0,7).map((p,i)=>
      '<li class="row" id="'+listId+'-'+i+'" role="option" aria-selected="false" data-pool="'+p.id+'">'+
      '<span class="item-icon" data-category="'+p.color+'">'+icon('chemical')+'</span>'+
      '<span class="row-text"><strong>'+escape(p.name)+'</strong><small>'+escape(p.location)+'</small></span></li>',
    ).join(''));
  }
  function invalidate() {
    if (!query && !message) return;
    reset();
    drawResults();
    highlight();
  }
  function choose(input, id) {
    if (input.value!==byId.get(id).label) invalidate();
    input.value=values[input.name]=byId.get(id).label;
    input.removeAttribute('aria-invalid');
    dismissSuggestions(input);
  }

  panel.addEventListener('input',event=>{
    const input=fieldFor(event);
    if (!input) return;
    invalidate();
    values[input.name]=input.value;
    input.removeAttribute('aria-invalid');
    suggest(input,true);
  });
  document.addEventListener('click',event=>{
    if (event.target.closest('#direction-form [type="submit"]')) return;
    for (const input of panel.querySelectorAll('#direction-form [aria-expanded="true"]')) {
      if (!input.closest('.endpoint').contains(event.target)) dismissSuggestions(input);
    }
  });
  panel.addEventListener('pointerdown',event=>{
    if (event.target.closest('.endpoint-options [role="option"]')) event.preventDefault();
  });
  panel.addEventListener('click',event=>{
    const option=event.target.closest('.endpoint-options [role="option"]');
    if (option) choose(option.closest('.endpoint').querySelector('input'),option.dataset.pool);
    const info=event.target.closest('[data-track-route]');
    const card=event.target.closest('[data-route-choice]');
    if (!card && !info) return;
    const index=Number(info?.dataset.trackRoute ?? card.dataset.routeChoice);
    if (!info && index===active) {
      highlight();
      return;
    }
    active=index;
    for (const choice of panel.querySelectorAll('[data-route-choice]')) {
      const selected=Number(choice.dataset.routeChoice)===active;
      choice.setAttribute('aria-pressed',String(selected));
      choice.closest('.route-card').toggleAttribute('data-current',selected);
    }
    if (info) track(routes[active]);
    else highlight();
  });
  panel.addEventListener('keydown',event=>{
    const input=fieldFor(event);
    if (!input) return;
    handleSuggestionKey(event,suggest,option=>choose(input,option.dataset.pool));
  });
  panel.addEventListener('submit',event=>{
    if (event.target.id!=='direction-form') return;
    event.preventDefault();
    calculate(event.target);
  });
  return {
    render, reset, current:()=>routes[active], routeNumber:()=>active+1,
    snapshot:()=>({values:{...values},routes,active,query,message}),
    load(previous) {
      values=previous?.values || {from:'',to:''};
      routes=previous?.routes || [];
      active=previous?.active ?? -1;
      query=previous?.query || '';
      message=previous?.message || '';
      loadPools();
    },
  };
}
