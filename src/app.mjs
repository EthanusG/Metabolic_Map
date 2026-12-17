import { createMoleculeTracker } from './molecule-tracker.mjs';
import { moleculeItinerary } from './molecule-itinerary.mjs';
import { pathwayMapSections, projectRoute, stepRoad } from './map-route-layout.mjs';
import { compartments, pool, reactions, routes, reactionSteps, mappedTerms, equation, useProfile, coreReactions } from './chemistry.mjs';
import { profile as createProfile } from './network.mjs';
import { buildMap, carrierGroups, cellPreview, entityBounds, revealFamilies, refreshTransportDashes, prioritizeHeading } from './map.mjs';
import { routeFrame } from './whole-cell.mjs';
import { createCamera } from './camera.mjs';
import { createDirections } from './directions.mjs';
import { formatATP, signedAmount as signed, summarizeRoute } from './route-summary.mjs';
import { dismissSuggestions, showSuggestions, handleSuggestionKey } from './suggestions.mjs';
import { createPortraitSheet } from './portrait-sheet.mjs';
import { structures } from './structures.mjs';
import { wikipedia } from './wikipedia.mjs';
import { poolAboutFor, reactionAboutFor, pathwayAboutFor, regulationAboutFor } from './about.mjs';

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const stageOneFile = typeof __STAGE_ONE_FILE__ !== 'undefined' && __STAGE_ONE_FILE__;
const stageOne = stageOneFile || params.get('view') === 'stage-1';
let reviewProfile, atlasData;
if (typeof __STAGE_ONE_FILE__ === 'undefined' || !__STAGE_ONE_FILE__) {
  if (!stageOne && params.get('review') === 'hepatocyte-west') {
    reviewProfile = await (await import('../stage-2/hepatocyte-region.mjs')).loadWesternHepatocyte();
  } else if (!stageOne) {
    atlasData = await import('./atlas.mjs');
  }
}
const dedicatedProfile = stageOne
  ? createProfile('stage-1','Human hepatocyte','Approved Stage 1 reference',{core:Object.keys(coreReactions)})
  : reviewProfile;
const profiles = [dedicatedProfile || atlasData.profilesById.get('liver')];
const profilesById = new Map(profiles.map(profile=>[profile.id,profile]));
const assetUrl = path => stageOneFile ? stageOneAssets[path] : new URL('./'+path,import.meta.url).href;
const escape = value => String(value).replace(/[&<>"']/g,char=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[char]));
function icon(name) {
  const svg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const mask=assetUrl('icons/'+name+'.png');
  return svg+' class="symbol-mask" data-symbol="'+name+'" style="'+escape('--symbol-mask:url("'+mask+'")')+'"></svg>';
}
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML=icon(el.dataset.icon);
const greek={α:'alpha',β:'beta',γ:'gamma',δ:'delta',ω:'omega'};
const normalize = value => value.toLowerCase().normalize('NFKD').replace(/\p{Mark}/gu,'')
  .replace(/[−–—‐‑]/g,'-').replace(/[αβγδω]/g,c=>greek[c]).replace(/\s+/g,' ').trim();

const atlas = $('atlas'), map = $('map'), world=$('world'), sidebar=$('sidebar');
const panel=$('panel-content'), pane=$('detail-pane'), input=$('search'), popover=$('popover');
const recentPreview=$('recent-preview'), searchFields=$('search-fields');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const narrow = matchMedia('(max-width: 760px), (orientation: portrait)');
const profileState = new Map();
let savedProfile;
try { savedProfile=localStorage.getItem('atlas-cell'); } catch {}
let profile=profilesById.get(savedProfile) || profiles[0];
let records, byId, searchIndex, nodes, extent, regions;
function indexProfile() {
  useProfile(profile);
  ({nodes,extent,regions}=profile.geography);
  records = buildMap(map,world,profile.geography);
  byId = new Map(records.map(record=>[record.id,record]));
  searchIndex = records.map(r=>[r,normalize([r.name,r.aliases,r.location,r.reaction,r.route].filter(Boolean).join(' '))]);
  map.setAttribute('aria-label','Metabolic map · '+profile.name);
  $('context').title=profile.name;
}
indexProfile();
const cleanState=()=>({compact:false,mode:null,query:'',hits:[],selected:null,route:null,routeSection:0,popover:null});
const state = cleanState();
const hasPane = () => Boolean(state.selected || state.route || state.mode);
const sheetHandle = $('sheet-handle');
const portraitSheet = createPortraitSheet(atlas,sheetHandle,hasPane,()=>camera.layoutChanged(),reducedMotion);
const inSearch = () => state.mode==='search' || state.mode==='recent-searches';
const occupiedWidth = () => parseFloat(getComputedStyle(atlas).getPropertyValue('--sidebar-width'))+
  (hasPane()?pane.offsetWidth:0);
const tightPane=room=>Math.max(0,Math.min(1,(580-room)/220));
function visibleArea({width,height}) {
  if (narrow.matches) {
    // While typing in a fully expanded sheet, keep the framing that
    // will be useful again when the sheet returns to its middle stop.
    const sheetHeight=portraitSheet.height ?? (hasPane()?86:118);
    const bottom=height-Math.min(sheetHeight,height*.42)-9;
    if (portraitSheet.topInset) return {left:10,right:width-10,top:portraitSheet.topInset,bottom};
    // Short landscape views and compact sheets share a column with the
    // zoom controls. In taller views the cell can fill the screen width.
    const tight=Math.max(0,Math.min(1,(width*.7+287-bottom)/60));
    return {left:10,right:width-15-51*tight,top:48-38*tight,bottom};
  }
  // Slide into the space between the upper and lower controls as a
  // desktop inspector narrows the map, without a second zoom breakpoint.
  const occupied=occupiedWidth(), tight=tightPane(width-occupied);
  return {left:occupied+16-10*tight,right:width-64+55*tight,top:43+78*tight,bottom:height-24-70*tight};
}
const fitPadding=()=>narrow.matches?8:25-17*tightPane(atlas.clientWidth-occupiedWidth());
const camera = createCamera(map,world,visibleArea,reducedMotion,()=>profile.geography.composition
  ? {geometry:profile.geography,padding:fitPadding()} : null);

if (stageOne) {
  document.title = 'Metabolic Map · Stage 1';
  sidebar.querySelector('.sidebar-footer').insertAdjacentHTML('beforeend','<span class="rail-label">Stage 1</span>');
}
if (reviewProfile) {
  atlas.dataset.review='hepatocyte-west';
  sidebar.querySelector('.sidebar-footer').insertAdjacentHTML('beforeend','<span class="rail-label">Stage 2 review</span>');
  const controls=document.createElement('nav');
  controls.className='material regional-views';
  controls.setAttribute('aria-label','Regional review views');
  controls.innerHTML=`<button type="button" data-frame="overview">Overview</button>
    <button type="button" data-frame="intermediate">Intermediate</button>
    <label><span class="sr-only">Detailed view</span><select aria-label="Detailed view">
      <option value="">Detail…</option><option value="interface">Mitochondrial interface</option>
      <option value="glycolysis">Glycolysis</option><option value="cycle">Citric acid cycle</option>
      <option value="citrate">Citrate and malate</option><option value="lipids">Carnitine relay</option>
      <option value="oxidation">β-Oxidation</option></select></label>`;
  const select=controls.querySelector('select');
  function showFrame(id) {
    const bounds=reviewProfile.review.views[id];
    if (id==='overview') camera.fit(bounds,{padding:24});
    else {
      const [x1,y1,x2,y2]=bounds;
      const x=(x1+x2)/2, y=(y1+y2)/2;
      camera.fit([x,y,x,y],{max:id==='intermediate'?.42:1.17,padding:0});
    }
    select.value=id==='overview' || id==='intermediate'?'':id;
    for (const button of controls.querySelectorAll('button')) {
      button.setAttribute('aria-pressed',String(button.dataset.frame===id));
    }
  }
  controls.addEventListener('click',event=>{
    const id=event.target.closest('button')?.dataset.frame;
    if (id) showFrame(id);
  });
  select.addEventListener('change',()=>{ if (select.value) showFrame(select.value); });
  atlas.append(controls);
  controls.querySelector('[data-frame="overview"]').setAttribute('aria-pressed','true');
  const sharedStyles=document.createElement('link');
  sharedStyles.rel='stylesheet';
  sharedStyles.href=new URL('../stage-2/hepatocyte-region.css',import.meta.url);
  document.head.append(sharedStyles);
}

function announce(message) {
  $('announcement').textContent = message;
}
function appearance() {
  return document.documentElement.dataset.theme;
}
let userTheme;
try { userTheme = localStorage.getItem('atlas-theme'); } catch {}
function theme(value) {
  camera.finish();
  document.documentElement.dataset.theme = value;
  const dark = value === 'dark';
  const control = $('appearance');
  control.innerHTML = icon(dark?'sun':'moon');
  control.setAttribute('aria-label',dark?'Use light appearance':'Use dark appearance');
  control.title = dark?'Use light appearance':'Use dark appearance';
}
theme(userTheme || (systemDark.matches?'dark':'light'));
systemDark.addEventListener('change', e=>{ if (!userTheme) theme(e.matches?'dark':'light'); });
$('appearance').addEventListener('click',()=>{
  userTheme = appearance()==='dark'?'light':'dark';
  theme(userTheme);
  try { localStorage.setItem('atlas-theme',userTheme); } catch {}
});

function syncNavigation(resizing=false) {
  const mobile=narrow.matches;
  const paneOpen=hasPane();
  const railVisible=!mobile || !paneOpen;
  atlas.classList.toggle('rail-compact',!mobile && state.compact);
  atlas.classList.toggle('pane-open',paneOpen);
  const sidebarToggle=$('hide-panel');
  sidebarToggle.setAttribute('aria-expanded',String(!state.compact));
  sidebarToggle.setAttribute('aria-label',state.compact?'Expand sidebar':'Retract sidebar');
  sidebarToggle.title=sidebarToggle.getAttribute('aria-label');
  sidebar.inert=!railVisible;
  sidebar.setAttribute('aria-hidden',String(!railVisible));
  pane.inert=!paneOpen;
  pane.setAttribute('aria-hidden',String(!paneOpen));
  sheetHandle.hidden=!mobile;
  portraitSheet.sync();
  if (!resizing) camera.layoutChanged();
  const browsing=paneOpen && !state.selected && !state.route;
  $('open-search').setAttribute('aria-expanded',String(browsing && inSearch()));
  $('directions').setAttribute('aria-expanded',String(browsing && state.mode==='directions'));
  $('open-recents').setAttribute('aria-expanded',String(browsing && state.mode==='recents'));
  syncRecentSelection();
  if (!railVisible && state.popover==='key') showPopover(null);
}
function showPopover(kind) {
  state.popover = kind;
  popover.inert = !kind;
  popover.toggleAttribute('data-open',Boolean(kind));
  $('context').setAttribute('aria-expanded',String(kind==='context'));
  $('legend').setAttribute('aria-expanded',String(kind==='key'));
  if (kind==='context' && !dedicatedProfile) {
    popover.className='material popover context-popover context-gallery';
    const choices=document.createElement('div');
    choices.className='context-tiles';
    choices.setAttribute('role','group');
    choices.setAttribute('aria-label','Cell types');
    for (const item of profiles) {
      const choice=document.createElement('button');
      choice.type='button';
      choice.className='context-tile';
      choice.dataset.profile=item.id;
      choice.setAttribute('aria-label',item.name);
      choice.setAttribute('aria-pressed',String(item===profile));
      const label=document.createElement('span');
      label.textContent=item.id==='liver'?'Hepatocyte':item.name;
      choice.append(cellPreview(item),label);
      choices.append(choice);
    }
    popover.replaceChildren(choices);
  } else if (kind==='context') {
    popover.className = 'material popover context-popover';
    popover.innerHTML = '<h2>Cell type</h2><div class="cell-choices" role="group" aria-label="Cell types">'+
      profiles.map(item=>'<button type="button" class="cell-choice" data-profile="'+escape(item.id)+'" aria-pressed="'+
        (item===profile)+'"><span>'+escape(item.name)+'</span>'+(item===profile?'<span aria-hidden="true">✓</span>':'')+'</button>').join('')+'</div>';
  }
  if (kind==='key') {
    popover.className = 'material popover key-popover';
    popover.innerHTML = '<h2>Map key</h2><ul class="key-list">'+[
      ['→','Catabolic direction','cat'],['→','Anabolic direction','ana'],
      ['⇄','Shared chemistry','shared'],['⇢','Membrane transport','transport'],
      ...(reviewProfile?[['⇢','Provisional transport','provisional']]:[]),
      ['⌒','Local substrate','side'],['↪','Local product','side'],
      ['●','Carbohydrate pool','sugar'],['●','Amino acid pool','amino'],
      ['●','Lipid pool','lipid'],['●','Nucleotide pool','nucleotide'],['●','Other intermediate','intermediate'],
    ].map(([glyph,text,tone])=>'<li><span class="key-swatch" style="--tone:var(--'+tone+')">'+glyph+'</span>'+text+'</li>').join('')+
      '</ul><div class="key-carriers">'+carrierGroups().map(({label,members})=>
        '<div class="key-carrier-family" role="group" aria-label="'+escape(label)+'">'+
        members.map(c=>'<span class="tone-'+c.color+'">'+escape(c.name)+'</span>').join('')+'</div>',
      ).join('')+'</div>';
  }
}
$('legend').addEventListener('click',()=>showPopover(state.popover==='key'?null:'key'));
$('context').addEventListener('click',()=>{
  showPopover(state.popover==='context'?null:'context');
  if (state.popover==='context') popover.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
});
popover.addEventListener('click',event=>{
  const choice=event.target.closest('[data-profile]');
  if (choice) switchProfile(choice.dataset.profile);
});
$('fit').addEventListener('click',()=>camera.fit(extent,{padding:fitPadding()}));
$('zoom-in').addEventListener('click',()=>camera.zoom(1.35));
$('zoom-out').addEventListener('click',()=>camera.zoom(1/1.35));
$('hide-panel').addEventListener('click',()=>{
  state.compact=!state.compact;
  syncNavigation();
});
$('close-pane').addEventListener('click',closePane);
$('back-pane').addEventListener('click',returnWithinPane);

function row(label, {action,id,detail,marker='arrow',initials,category='intermediate',tooltip=true,optionId,pressed}={}) {
  const heading = '<strong>'+escape(label)+'</strong>';
  const glyph = initials ? escape(initials) : icon(marker);
  return '<button type="button" class="row" data-action="'+action+'" data-id="'+escape(id || '')+'"'+
    (pressed===undefined?'':' aria-pressed="'+pressed+'"')+
    (optionId?' id="'+optionId+'" role="option" aria-selected="false" tabindex="-1"':'')+
    (tooltip?' title="'+escape([label,detail].filter(Boolean).join(' · '))+'"':'')+
    '><span class="item-icon row-icon" data-category="'+category+'" aria-hidden="true">'+glyph+'</span><span class="row-text">'+heading+
    (detail?'<small>'+escape(detail)+'</small>':'')+'</span><span class="trailing">'+icon('next')+'</span></button>';
}
function section(title) {
  return '<h3 class="section-title">'+escape(title)+'</h3>';
}
const coreRouteTones = {
  glycolysis:'cat', oxidative:'cat', cycle:'cat', lactate:'shared',
  import:'cat', replenish:'ana', bypass:'ana', prpp:'ana',
};
const routeTone=id=>routes[id]?.tone || coreRouteTones[id] || 'shared';
const isCycle=id=>id==='cycle' || routes[id]?.cycle;
function routeList(ids) {
  return '<div class="grouped-list">'+ids.map(id=>row(routes[id].name,{
    action:'route',id,marker:isCycle(id)?'loop':'trunk',category:routeTone(id),tooltip:false,
  })).join('')+'</div>';
}
const regionNames={m:'Mitochondrion',p:'Chloroplast',l:'Thylakoid',er:'Endoplasmic reticulum',d:'Lipid droplet',g:'Peroxisome'};
const regionInitials={c:'CY',m:'MT',er:'ER',d:'LD',ly:'LY',g:'PX',bl:'BC',p:'CP',l:'TH',gut:'IL',b:'BF'};
function drawRegions() {
  if (!Object.hasOwn(regions,'c')) regions={c:extent,...regions};
  $('region-links').innerHTML=Object.keys(regions).map(id=>row(regionNames[id] || compartments[id],{
    action:'region',id,initials:regionInitials[id],category:'compartment',
  })).join('');
}
drawRegions();

const historyKey=name=>'metabolic-map-'+name+(profile.id==='liver'?'':':'+profile.id);
const recentItemsKey=()=>historyKey('recents');
const recentSearchesKey=()=>historyKey('recent-searches');
const historyLimit = 30;

function loadHistory(key) {
  try {
    const saved=JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) return saved.filter(item=>Number.isFinite(item?.at));
  } catch {}
  return [];
}
function saveHistory(key, items) {
  try { localStorage.setItem(key,JSON.stringify(items)); } catch {}
}
const recentKey = record => ['enzyme','cofactor'].includes(record.type)?'reaction:'+record.reaction:record.id;
const searchKey = query => normalize(query).replace(/\s+/g,' ');
let recents=[],recentSearches=[];
function loadProfileHistory() {
  recents=loadHistory(recentItemsKey()).map(item=>
    ['local:sdh:q','local:sdh:qh2'].includes(item.id)?{...item,id:'reaction:sdh'}:item,
  ).filter((item,i,items)=>byId.has(item.id) && items.findIndex(other=>other.id===item.id)===i).slice(0,historyLimit);
  recentSearches=loadHistory(recentSearchesKey())
    .filter(item=>typeof item.query==='string' && searchKey(item.query)).slice(0,historyLimit);
}
loadProfileHistory();

function remember(id) {
  recents=[{id,at:Date.now()},...recents.filter(item=>item.id!==id)].slice(0,historyLimit);
  saveHistory(recentItemsKey(),recents);
  drawRecentPreview();
}
function rememberSearch(query) {
  const key=searchKey(query);
  if (!key) return;
  recentSearches=[{query,at:Date.now()},...recentSearches.filter(item=>searchKey(item.query)!==key)].slice(0,historyLimit);
  saveHistory(recentSearchesKey(),recentSearches);
}
function syncRecentSelection() {
  const selected=byId.get(state.selected);
  const current=selected?recentKey(selected):state.route?'pathway:'+state.route:null;
  for (const button of recentPreview.querySelectorAll('.row')) {
    if (button.dataset.id===current) button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  }
}
function entityRow(record, detail, tooltip = true, optionId) {
  return row(record.name,{
    action:'entity',id:record.id,detail,tooltip,optionId,
    category:record.route?routeTone(record.route):record.pool?pool(record.pool).color:
      record.color || reactions[record.reaction]?.tone,
    marker:record.type==='pathway'?(isCycle(record.route)?'loop':'trunk'):record.pool || record.type==='cofactor'?'chemical':'enzyme',
  });
}
function reactionLocation(record) {
  const detail=!record?.pool && reactions[record?.reaction]?.stepDetail;
  return [record?.location,detail].filter(Boolean).join(' · ');
}
function recordLocation(record) {
  const location=reactionLocation(record);
  if (record.stations?.length) return location+' · Shared drawing';
  if (record.type==='pool' || profile.geography.coverage?.[record.reaction]?.mode==='detail') {
    return location+' · Details only';
  }
  if (record.type==='local') return record.location+' · '+reactions[record.reaction].short;
  if (record.type==='cofactor') return 'Enzyme-bound · '+reactions[record.reaction].short;
  if (record.pool && record.reaction && Number.isFinite(record.n)) {
    const role=(record.n<0?'Substrate of ':'Product of ')+reactions[record.reaction].name;
    return record.location?record.location+' · '+role:role;
  }
  return location || 'Pathway';
}
function drawRecentPreview() {
  const preview=recents.slice(0,3).map(item=>byId.get(item.id));
  recentPreview.innerHTML=preview.map(record=>entityRow(record,
    preview.some(other=>other!==record && other.name===record.name)?recordLocation(record):undefined,
  )).join('');
  syncRecentSelection();
}
function historyList(items, renderItem) {
  return '<div class="recent-list grouped-list">'+items.map(renderItem).join('')+'</div>';
}
function drawHistory(items, kind, renderItem, emptyMessage) {
  if (!items.length) return '<p>'+emptyMessage+'</p>';
  const cutoff=new Date().setHours(0,0,0,0);
  return [['Today',true],['Earlier',false]].map(([label,today])=>{
    const group=items.filter(item=>(item.at>=cutoff)===today);
    if (!group.length) return '';
    const clearLabel=today?'Clear '+kind+' from today':'Clear earlier '+kind;
    return '<section class="history-group"><div class="history-heading">'+section(label)+
      '<button type="button" class="text-button clear-history" data-action="clear-history"'+
      ' data-history="'+kind+'" data-period="'+(today?'today':'earlier')+'" data-cutoff="'+cutoff+'"'+
      ' aria-label="'+clearLabel+'">Clear</button></div>'+
      historyList(group,renderItem)+'</section>';
  }).join('');
}
function drawRecents() {
  return drawHistory(recents,'items',item=>{
    const record=byId.get(item.id);
    return entityRow(record,recordLocation(record),false);
  },'No recent items yet.');
}
function searchHistoryRow(item) {
  return row(item.query,{action:'repeat-search',id:item.query,marker:'search',tooltip:false});
}
function drawRecentlySearched() {
  return drawHistory(recentSearches,'searches',searchHistoryRow,'No recent searches yet.');
}
function clearHistory(button) {
  const {history,period,cutoff}=button.dataset;
  const today=period==='today';
  const keep=item=>(item.at>=Number(cutoff))!==today;
  if (history==='searches') {
    recentSearches=recentSearches.filter(keep);
    saveHistory(recentSearchesKey(),recentSearches);
  } else {
    recents=recents.filter(keep);
    saveHistory(recentItemsKey(),recents);
    drawRecentPreview();
  }
  drawPanel(false);
  (panel.querySelector('.clear-history') || $('pane-title')).focus({preventScroll:true});
  announce(button.getAttribute('aria-label').replace('Clear ','Cleared '));
}
const tracker=createMoleculeTracker(panel,{escape,reduceMotion:reducedMotion,onStep:trackStep});
const directions=createDirections(panel,{escape,normalize,icon,highlight:highlightDirections,
  track:openTracker});
let trackerReturnScroll=0;
function openTracker(route) {
  if (!route) return;
  trackerReturnScroll=panel.scrollTop;
  tracker.open(moleculeItinerary(route,profile));
  drawPanel();
  trackStep(tracker.current());
  $('pane-title').focus({preventScroll:true});
}
function trackStep(frame) {
  updateMap();
  if (!frame) return;
  const locations=['Split','Merge'].includes(frame.kind)
    ? [...frame.stations,...frame.inputsOnMap] : frame.stations;
  const stations=locations.map(id=>byId.get('node:'+id)).filter(Boolean);
  const local=(frame.local || []).map(id=>byId.get(id)).filter(Boolean);
  const targets=stations.length || local.length?[...stations,...local]:[byId.get('reaction:'+frame.road)].filter(Boolean);
  focus(targets,36,.8);
}

const openPathwayGroups=new Set();
function drawDirections() {
  const catalog=profile.pathwayGroups;
  const pathways=catalog ? catalog.map(([name,ids],index)=>{
    const open=openPathwayGroups.has(index);
    return '<section class="pathway-group">'+
      '<button type="button" class="pathway-group-toggle" data-disclosure data-pathway-group="'+index+'"'+
        ' aria-expanded="'+open+'" aria-controls="pathway-group-'+index+'">'+
        '<span class="pathway-group-name">'+escape(name)+'</span>'+
        '<span class="pathway-chevron">'+icon('next')+'</span></button>'+
      '<div class="disclosure-panel" id="pathway-group-'+index+'"'+(open?'':' inert')+'>'+
        '<div class="disclosure-clip">'+routeList(ids.filter(id=>routes[id]))+'</div></div>'+
    '</section>';
  }).join('') : routeList(Object.keys(routes));
  return directions.render()+section('Pathways')+pathways;
}
function groupSearch() {
  const matchingNodes = new Set(state.hits.filter(r=>r.type==='node').map(r=>r.pool));
  return state.hits.filter(r=>r.type!=='enzyme' || !state.hits.some(h=>h.id==='reaction:'+r.reaction))
    .sort((a,b)=>Number(!matchingNodes.has(a.pool))-Number(!matchingNodes.has(b.pool)));
}
function drawSearch() {
  if (!state.query) {
    if (!recentSearches.length) return '';
    return '<h3 class="section-title"><button type="button" class="history-link" data-action="open-search-history">'+
      'Recently Searched'+icon('next')+'</button></h3>'+
      historyList(recentSearches.slice(0,3),searchHistoryRow);
  }
  if (!state.hits.length) return '<p>No results for “'+escape(state.query)+'”.</p>';
  return '';
}
function showSearchResults() {
  showSuggestions(input,groupSearch().map((record,i)=>
    entityRow(record,recordLocation(record),false,'search-option-'+i),
  ).join(''));
}

const subscript = '₀₁₂₃₄₅₆₇₈₉';
const formatFormula = formula => formula.replace(/\d/g,n=>subscript[n]);
const atomicWeights = {C:12.011,H:1.008,O:15.999,N:14.007,S:32.06,P:30.974};
const molecularWeight = formula => [...formula.matchAll(/([A-Z][a-z]?)(\d*)/g)]
  .reduce((sum,[,symbol,n])=>sum+atomicWeights[symbol]*Number(n||1),0).toFixed(2);
function field(term, value) {
  return value?'<dt>'+escape(term)+'</dt><dd>'+escape(value)+'</dd>':'';
}
const ledgerField = (name, count, context) => field(name,signed(count)+' · '+context);
const directionLabels = {
  cat:'Catabolic', ana:'Anabolic', shared:'Shared', transport:'Transport',
};
const articles = {
  pathway: {
    glycolysis:'Glycolysis', lactate:'Lactic_acid_fermentation', oxidative:'Pentose_phosphate_pathway#Oxidative_phase',
    prpp:'Phosphoribosyl_pyrophosphate', import:'Pyruvate_decarboxylation',
    replenish:'Pyruvate_carboxylase', cycle:'Citric_acid_cycle', bypass:'Fructose_1,6-bisphosphatase',
  },
  metabolite: {
    glc:'Glucose', g6p:'Glucose_6-phosphate', f6p:'Fructose_6-phosphate',
    fbp:'Fructose_1,6-bisphosphate', dhap:'Dihydroxyacetone_phosphate', gap:'Glyceraldehyde_3-phosphate',
    bpg:'1,3-Bisphosphoglyceric_acid', pg3:'3-Phosphoglyceric_acid', pg2:'2-Phosphoglyceric_acid',
    pep:'Phosphoenolpyruvic_acid', pyr:'Pyruvic_acid', lac:'Lactic_acid',
    pgl:'6-Phosphogluconolactone', pgn:'6-Phosphogluconic_acid', ru5p:'Ribulose_5-phosphate',
    r5p:'Ribose_5-phosphate', prpp:'Phosphoribosyl_pyrophosphate', ala:'Alanine', glu:'Glutamic_acid',
    accoa:'Acetyl-CoA', oaa:'Oxaloacetic_acid', cit:'Citric_acid', icit:'Isocitric_acid',
    akg:'Alpha-Ketoglutaric_acid', succoa:'Succinyl-CoA', suc:'Succinic_acid',
    fum:'Fumaric_acid', mal:'Malic_acid',
    atp:'Adenosine_triphosphate', adp:'Adenosine_diphosphate', amp:'Adenosine_monophosphate',
    gtp:'Guanosine_triphosphate', gdp:'Guanosine_diphosphate', nad:'Nicotinamide_adenine_dinucleotide',
    nadh:'Nicotinamide_adenine_dinucleotide', nadp:'Nicotinamide_adenine_dinucleotide_phosphate',
    nadph:'Nicotinamide_adenine_dinucleotide_phosphate',
    coa:'Coenzyme_A', h:'Hydrogen_ion', h2o:'Water', co2:'Carbon_dioxide', hco3:'Bicarbonate', pi:'Phosphate',
  },
  enzyme: {
    gk:'Glucokinase', pgi:'Glucose-6-phosphate_isomerase', pfk:'Phosphofructokinase_1',
    fbpase:'Fructose_1,6-bisphosphatase', ald:'Fructose-bisphosphate_aldolase',
    tpi:'Triose-phosphate_isomerase', gapdh:'Glyceraldehyde-3-phosphate_dehydrogenase',
    pgk:'Phosphoglycerate_kinase', pgm:'Phosphoglycerate_mutase', eno:'Enolase', pk:'Pyruvate_kinase',
    g6pd:'Glucose-6-phosphate_dehydrogenase', pgls:'6-phosphogluconolactonase',
    pgd:'Phosphogluconate_dehydrogenase_(decarboxylating)', rpi:'Ribose-5-phosphate_isomerase',
    prs:'Ribose-phosphate_diphosphokinase', ldh:'Lactate_dehydrogenase', alt:'Alanine_transaminase',
    vdac:'Voltage-dependent_anion_channel', mpc:'Mitochondrial_pyruvate_carrier',
    pdh:'Pyruvate_dehydrogenase_complex', pc:'Pyruvate_carboxylase', cs:'Citrate_synthase',
    aco:'Aconitase', idh:'Isocitrate_dehydrogenase', ogdh:'Alpha-ketoglutarate_dehydrogenase',
    scs:'Succinyl-CoA_synthetase', sdh:'Succinate_dehydrogenase', fum:'Fumarase', mdh:'Malate_dehydrogenase',
  },
};
// The displayed name carries a verified article where one exists; the older
// table above stays as the keyed fallback for the Stage 1 core entities.
const wikipediaFor = (kind, id, name) => wikipedia[kind]?.[name] || profile.articles?.[kind]?.[id] || articles[kind]?.[id];
function reference(label,url) {
  return '<a class="meta-link" href="'+escape(url)+'" target="_blank" rel="noopener">'+escape(label)+' ↗</a>';
}
function detailIntro(entries, article) {
  const facts = entries.filter(([,value])=>value).map(([term,value])=>'<div>'+field(term,value)+'</div>');
  const source = article?'<p class="detail-wikipedia">More on '+reference('Wikipedia','https://en.wikipedia.org/wiki/'+article)+'</p>':'';
  const properties = facts.length?'<dl class="detail-facts">'+facts.join('')+'</dl>':'';
  return properties || source?'<div class="detail-intro">'+properties+source+'</div>':'';
}
function detailSection(title, body, grouped = false) {
  return body?'<section class="detail-section">'+section(title)+
    '<div class="detail-card'+(grouped?' grouped-list':'')+'">'+body+'</div></section>':'';
}
function detailAbout(description) {
  return description?detailSection('About','<p class="detail-copy">'+escape(description)+'</p>'):'';
}
const referenceDatabases={
  'enzyme.expasy.org':'ENZYME',
  'pmc.ncbi.nlm.nih.gov':'PubMed Central',
  'pubmed.ncbi.nlm.nih.gov':'PubMed',
  'doi.org':'DOI',
  'rhea-db.org':'Rhea',
  'reactome.org':'Reactome',
  'ncbi.nlm.nih.gov':'NCBI',
  'bigg.ucsd.edu':'BiGG',
};
function detailReferences(reaction) {
  const references=[
    ...(reaction.ec?[{url:'https://enzyme.expasy.org/EC/'+reaction.ec.split(' ')[0]}]:[]),
    ...[reaction.url,...(reaction.moreUrls || [])].map(url=>({url})),
    ...reaction.regulation,
  ];
  const sources=new Map();
  for (const {url,reference:title} of references) {
    if (!url) continue;
    const address=new URL(url,location.href);
    const path=address.pathname.replace(/\/+$/,'');
    const host=address.hostname.replace(/^www\./,'');
    const key=address.origin+path+address.search;
    const entry=sources.get(key);
    if (entry) {
      entry.title ||= title;
      continue;
    }
    const id=host==='doi.org'?path.slice(1):path.split('/').at(-1);
    const label=[referenceDatabases[host] || host,id].filter(Boolean).join(' · ');
    sources.set(key,{url,title,label});
  }
  const links=[...sources.values()].map(({url,title,label})=>'<li>'+reference(title || label,url)+'</li>');
  // Reading and lecture citations stay in the scientific register. Show
  // the curated database and journal links in the inspector.
  return detailSection('References',links.length?'<ul class="detail-references">'+links.join('')+'</ul>':'');
}
function drawStructure(id, name) {
  const record=structures[id] || profile.structures?.[id];
  if (!record) return '';
  const { width, height, description } = record;
  const source = assetUrl((structures[id]?'structures/':'hepatocyte-structures/')+id+'.svg');
  const alt = ['Skeletal structure of '+name+'.',description].filter(Boolean).join(' ');
  return detailSection('Structure','<div class="structure-diagram"><img src="'+escape(source)+'"'+
    ' width="'+width+'" height="'+height+'" alt="'+escape(alt)+'"></div>');
}
function reactionRow(id,detail) {
  const r=reactions[id];
  const subtitle=[detail,r.stepDetail].filter(Boolean).join(' · ');
  return row(r.name,{action:'entity',id:'reaction:'+id,detail:subtitle,marker:'enzyme',category:r.tone,tooltip:false});
}
function displayNote(id,count=1) {
  const geo=profile.geography;
  if (!geo.coverage) return '';
  if (!stepRoad(geo,reactions,id,count)) {
    return 'Details only';
  }
  return geo.coverage[id].mode==='grouped'?'Shared drawing':'';
}
function modelNotes(id,r) {
  if (!r.routing) return '';
  const status={'inspect-only':'Qualified example · excluded from calculated routes',
    'qualified-net':'Qualified net transfer · available in Directions',
    symbolic:'Polymer state · excluded from net calculations'}[r.routing.eligibility];
  const note=r.note!==reactionAboutFor(id,r)?r.note:'';
  const lines=[r.interface,displayNote(id),status,note].filter(Boolean);
  return lines.length?detailSection('Model and map','<p class="detail-copy">'+lines.map(escape).join('<br>')+'</p>'):'';
}
function drawEntity(record) {
  const { type,pool:id,reaction } = record;
  const r = reactions[reaction];
  if (id) {
    const p = pool(id);
    const related = Object.entries(reactions).filter(([,candidate])=>candidate.terms[id]);
    return detailIntro([
      ['Formula',p.formula && !p.unit?formatFormula(p.formula):''],
      ['Net charge',!p.unit?signed(p.charge):''],
      ['Molar mass',p.formula && !p.unit?molecularWeight(p.formula)+' g/mol':''],
    ],wikipediaFor('metabolite',p.chemical,p.name))+
      detailAbout(poolAboutFor(profile,id,p.chemical))+
      (p.nameOnly && !profile.structures?.[id]?'':drawStructure(profile.structures?.[id]?id:p.chemical,p.name))+
      detailSection('Reactions',related.map(([id,r])=>reactionRow(id,compartments[r.location])).join(''),true);
  }
  const cofactor = type==='cofactor';
  const regulation = r.regulation.length ? '<ul class="regulation-list">'+r.regulation.map((entry,i)=>
    '<li><button type="button" class="regulation-toggle" data-disclosure aria-expanded="false" aria-controls="regulation-'+i+'">'+
    '<span class="regulation-summary">'+
    '<strong>'+escape(entry.regulator)+'</strong>'+
    '<span class="regulation-meta"><span class="regulation-effect" data-effect="'+escape(entry.effect)+'">'+
    escape(entry.effect)+'</span> · '+escape(entry.mechanism)+'</span></span>'+
    '<span class="regulation-chevron">'+icon('next')+'</span></button>'+
    '<div class="disclosure-panel" id="regulation-'+i+'" inert><div class="disclosure-clip">'+
    '<div class="regulation-detail"><p>'+escape(regulationAboutFor(reaction,entry))+'</p></div></div></div></li>'
  ).join('')+'</ul>' : '';
  return detailIntro([
    ['EC number',r.ec],['Direction',r.direction==='⇌'?'Reversible':'Forward'],
    ['Map role',directionLabels[r.tone]],['Bound state',cofactor?record.name:''],
  ],cofactor?'Flavin_adenine_dinucleotide':wikipediaFor('enzyme',reaction,r.catalogName || r.name) || wikipediaFor('enzyme',reaction,r.name))+
    detailSection('Alias',r.nameAliases?.length?'<ul class="detail-copy detail-aliases">'+
      r.nameAliases.map(name=>'<li>'+escape(name)+'</li>').join('')+'</ul>':'')+
    detailAbout(reactionAboutFor(reaction,r))+modelNotes(reaction,r)+
    (cofactor?drawStructure(record.color,record.name):'')+
    detailSection('Reaction','<div class="equation">'+escape(equation(r.routing?r.terms:mappedTerms(r),r.direction,r.tone==='transport' || new Set(Object.keys(r.terms).map(id=>id.split('.')[1])).size>1,r.routing?[]:r.boundStates))+'</div>')+
    detailSection('Cofactors',r.cofactors?.length?'<p class="detail-copy">'+escape(r.cofactors.join(', '))+'</p>':'')+
    detailSection('Regulation',regulation,true)+
    (record.variants?.length?detailSection('Reaction steps',record.variants.map(key=>reactionRow(key,compartments[reactions[key].location])).join(''),true):'')+
    detailReferences(r);
}
const pathwaySectionsByRoute=new WeakMap();
function routeSections(route) {
  if (!route || !profile.geography.plateScale) return [];
  if (!pathwaySectionsByRoute.has(route)) {
    pathwaySectionsByRoute.set(route,pathwayMapSections(profile.geography,reactions,reactionSteps(route),route.from));
  }
  return pathwaySectionsByRoute.get(route);
}
function routeView(route,index=state.routeSection) {
  if (!route || !profile.geography.plateScale) return;
  const sections=routeSections(route);
  return sections[index] || projectRoute(profile.geography,reactions,reactionSteps(route),route.from,route.to,sections);
}
function pathwaySectionName(part) {
  if (part.detailOnly) return 'Details only';
  const stationName=id=>nodes[id].label?.replaceAll('|',' ') || pool(nodes[id].pool || id).name;
  if (part.entry.length===1 && part.exit.length===1) {
    return stationName(part.entry[0])+' → '+stationName(part.exit[0]);
  }
  const id=part.reactions[0];
  return reactions[id].short || reactions[id].name;
}
function pathwaySectionRows(route) {
  const sections=routeSections(route);
  if (sections.length<2) return '';
  return row('All sections',{action:'route-section',id:'-1',pressed:state.routeSection===-1,
    marker:'trunk',category:routeTone(state.route),tooltip:false})+sections.map((part,index)=>row(pathwaySectionName(part),{
    action:'route-section',id:String(index),pressed:index===state.routeSection,
    marker:'trunk',category:routeTone(state.route),tooltip:false,
  })).join('');
}

function drawRoute() {
  const id=state.route, route=routes[id], steps=reactionSteps(route);
  const {ledger,stepCount,netEquation,atpEquivalent,directATP,qualified}=summarizeRoute(steps);
  const view=routeView(route,-1);
  const notes=[];
  if (view?.details.length) {
    const count=view.details.length;
    if (count) notes.push(count===stepCount?'This pathway is available in the steps and Molecule Tracker. It has no permanent map drawing yet.':
      count+(count===1?' step has':' steps have')+' no permanent drawing. Follow the complete sequence in Molecule Tracker.');
  }
  if (qualified.length) notes.push(netEquation?'Includes qualified net transfers. See individual steps for assumptions.':
    'Includes qualified steps. No verified end-to-end total is assigned.');
  if (route.note && route.note!==pathwayAboutFor(id,route) && ['glucoseAlanine','citratePyruvateReturn','aerobicGlucose'].includes(id)) notes.push(route.note);
  return detailIntro([
    ['Steps',String(stepCount)],['Route type',route.collection?'Branches':isCycle(id)?'Cycle':'Linear'],
    ['Map role',directionLabels[routeTone(id)]],
  ],wikipediaFor('pathway',id,route.name))+
    detailAbout(pathwayAboutFor(id,route))+
    (notes.length?detailSection('Model and map','<p class="detail-copy">'+notes.map(escape).join('<br>')+'</p>'):'')+
    '<button type="button" class="action tracker-entry" data-action="track-pathway">Track molecules</button>'+
    detailSection('Map sections',pathwaySectionRows(route),true)+
    (route.summary!==false && netEquation?detailSection('Net reaction','<div class="equation">'+escape(netEquation)+'</div>'):'')+
    (route.summary!==false && netEquation && (ledger.length || atpEquivalent)?detailSection('Energy and redox','<dl>'+
      ledger.map(({name,n,location})=>ledgerField(name,n,location)).join('')+
      (directATP==null?'':field('Direct ATP equivalents',signed(directATP)))+
      (atpEquivalent?field('ATP equivalents (potential)',formatATP(atpEquivalent)):'')+'</dl>'):'')+
    detailSection('Reaction steps',Object.entries(steps).map(([id,n])=>
      reactionRow(id,[Math.abs(n)+'×',n<0?'Reverse':'',compartments[reactions[id].location],displayNote(id,n)].filter(Boolean).join(' · ')),
    ).join(''),true);
}
function hasBack() {
  return Boolean(tracker.session() || state.selected && (state.mode || state.route) || state.route || state.mode==='recent-searches');
}
function drawPaneHeader(selected) {
  const route=routes[state.route];
  const modeName={
    search:'Search',directions:'Directions',recents:'Recents','recent-searches':'Recently Searched',
  }[state.mode];
  const tracking=tracker.session();
  const title=tracking?'Route Details':selected?.type==='cofactor'?reactions[selected.reaction].name:selected?.name || route?.name || modeName || '';
  const eyebrow=tracking?'':reactionLocation(selected) || route?.region;
  $('pane-title').textContent=title;
  $('pane-eyebrow').textContent=eyebrow || '';
  $('pane-eyebrow').hidden=!eyebrow;
  const back=$('back-pane');
  back.hidden=!hasBack();
  const destination=tracking?(route?'Pathway':'Directions'):selected && route?'Pathway':state.mode==='directions' && route?'Pathways'
    :state.mode==='recent-searches'?'Search':modeName;
  back.setAttribute('aria-label','Back to '+(destination || 'map'));
  back.title=back.getAttribute('aria-label');
  back.parentElement.classList.toggle('has-back',!back.hidden);
}
let panelAnimation;
function drawPanel(animate = true) {
  const selected = byId.get(state.selected);
  drawPaneHeader(selected);
  searchFields.hidden=tracker.session() || selected || state.route || state.mode!=='search';
  $('clear-search').hidden=!input.value;
  panel.innerHTML=tracker.session()?tracker.render():selected?drawEntity(selected):state.route?drawRoute()
    : state.mode==='directions'?drawDirections():state.mode==='recents'?drawRecents()
    : state.mode==='recent-searches'?drawRecentlySearched():state.mode==='search'?drawSearch():'';
  if (searchFields.hidden) dismissSuggestions(input);
  else showSearchResults();
  panel.scrollTop=0;
  if (tracker.session()) tracker.paint();
  panelAnimation?.cancel();
  if (animate && !reducedMotion.matches) panelAnimation=panel.animate(
    [{opacity:.65,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],
    {duration:230,easing:'cubic-bezier(.22,1,.36,1)'},
  );
}
function updateMap() {
  camera.finish();
  const selected=byId.get(state.selected);
  const visibleHits=selected?[]:state.hits;
  const hitIds = new Set(visibleHits.map(r=>r.id));
  for (const hit of visibleHits) for (const station of hit.stations || []) hitIds.add('node:'+station);
  const selectedStations=new Set(selected?.stations?.map(id=>'node:'+id));
  const hitReactions = new Set(visibleHits.filter(r=>['enzyme','reaction'].includes(r.type)).map(r=>r.reaction));
  const frame=tracker.current();
  const position=new Set(frame?.stations.map(id=>'node:'+id));
  atlas.toggleAttribute('data-tracking',Boolean(frame));
  const computed=state.mode==='directions' && !state.route?directions.current():null;
  const steps=computed?.steps || (state.route?reactionSteps(routes[state.route]):{});
  // Chain-specific steps share one drawn cycle. Keep the full IDs in
  // equations, recents and directions, resolving only the visual highlight.
  const displayed=id=>profile.geography.representatives?.[id] || id;
  const selectedEnzyme=profile.geography.composition && selected?.type==='reaction'
    ? 'enzyme:'+displayed(selected.reaction) : null;
  const trace=computed?.display || routeView(routes[state.route],frame?-1:state.routeSection);
  const annotations=new Set(trace?.details);
  const localEnds=new Set(frame?.local || trace?.local);
  const stepIds=new Set(trace?Object.keys(trace.roads):Object.keys(steps).map(displayed));
  const directionsByRoad=new Map(Object.entries(steps).map(([id,n])=>[displayed(id),n]));
  for (const id of [...hitReactions]) hitReactions.add(displayed(id));
  const routeStations=trace && new Set(trace.stations);
  const routePools = new Set(trace ? trace.stations.map(id=>nodes[id].pool || id)
    : records.filter(r=>r.type==='reaction' && stepIds.has(r.reaction)).flatMap(r=>r.core));
  // Keep the pathway available via Back while an unrelated item is open.
  const showRoute=!selected || (selected.reaction
    ? stepIds.has(displayed(selected.reaction)) || annotations.has(selected.reaction)
    : routePools.has(selected.pool) || localEnds.has(selected.id));
  if (profile.geography.composition) {
    // A query or itinerary can request a route before its usual zoom level.
    // Reveal its endpoints and continuations together with the colored shaft.
    const stations=[...position,...hitIds,...selectedStations,state.selected].filter(id=>id?.startsWith('node:')).map(id=>id.slice(5));
    revealFamilies({
      guides:showRoute ? trace?.guides : undefined,
      stations:showRoute && routeStations ? [...stations,...routeStations] : stations,
      reactions:[...hitReactions,...visibleHits.filter(r=>r.type==='local').map(r=>r.reaction),
        selected?.reaction,frame?.road,...(showRoute?stepIds:[])],
    });
  }
  const routeGuides=new Set(showRoute ? trace?.guides : undefined);
  for (const guide of world.querySelectorAll('[data-route-guide]')) {
    guide.classList.toggle('on-route',routeGuides.has(Number(guide.dataset.routeGuide)));
  }
  for (const r of records) {
    if (!r.el) continue;
    r.el.classList.toggle('search-match',hitIds.has(r.id));
    r.el.classList.toggle('selected',state.selected===r.id || selectedStations.has(r.id) || selectedEnzyme===r.id);
    r.selectBranch?.(state.selected===r.id);
    r.el.classList.toggle('tracker-position',position.has(r.id));
    const selectedPathway=!selected && r.type==='pathway' && r.route===state.route;
    r.el.classList.toggle('on-route',selectedPathway || showRoute &&
      (r.type==='node' && (routeStations ? routeStations.has(r.id.slice('node:'.length)) : routePools.has(r.pool)) ||
        r.type==='reaction' && stepIds.has(r.reaction)));
    if (r.type==='local') r.el.classList.toggle('route-endpoint',Boolean(showRoute && (localEnds.has(r.id) ||
      !trace && computed && stepIds.has(r.reaction) && (r.pool===computed.from || r.pool===computed.to))));
    if (r.halo) {
      const active=Boolean(frame?.road===r.reaction);
      r.halo.classList.toggle('tracker-step',active);
      r.el.classList.toggle('tracker-step',active);
      const onRoute=active || showRoute && stepIds.has(r.reaction);
      r.halo.classList.toggle('on-route',onRoute);
      const parts=onRoute ? trace?.roads[r.reaction] : undefined;
      if (active) r.halo.dataset.routeDirection=frame.count>0?'forward':'reverse';
      else if (onRoute) r.halo.dataset.routeDirection=parts?'traced':directionsByRoad.get(r.reaction)>0?'forward':'reverse';
      else delete r.halo.dataset.routeDirection;
      for (const lane of r.halo.querySelectorAll('[data-route-part]')) {
        lane.classList.toggle('route-traced',Boolean(parts?.includes(lane.dataset.routePart)));
      }
      r.halo.classList.toggle('search-match',hitReactions.has(r.reaction));
      r.halo.classList.toggle('selected',!annotations.has(selected?.reaction) && displayed(selected?.reaction)===r.reaction);
    }
  }
  if (profile.geography.composition) {
    prioritizeHeading(!selected && state.route ? byId.get('pathway:'+state.route)?.heading : undefined);
    refreshTransportDashes();
  }
}
function focus(records, padding = 40, max = 1.25, trace) {
  records=records.flatMap(r=>r?.stations?.length ? r.stations.map(id=>byId.get('node:'+id)) : [r]).filter(r=>r?.point);
  if (!records.length) return;
  const [x1,y1,x2,y2]=entityBounds(records);
  const bounds=[x1-68,y1-52,x2+68,y2+52];
  if (trace && profile.geography.composition) {
    const area=visibleArea(camera.viewport());
    const control=$('fit').getBoundingClientRect();
    const gutter=control.width && !(narrow.matches && portraitSheet.topInset) ? Math.max(0,area.right-control.left) : 0;
    const title=state.route && byId.get('pathway:'+state.route)?.heading;
    const frame=routeFrame(profile.geography,trace,bounds,area,padding,max,gutter,title);
    camera.fit(frame.bounds,{padding,max:frame.scale});
    return;
  }
  camera.fit(bounds,{padding,max});
}
let searchTimer;
function switchProfile(id) {
  const next=profilesById.get(id);
  if (!next || next===profile) { showPopover(null); $('context').focus({preventScroll:true}); return; }
  tracker.close();
  clearTimeout(searchTimer);
  profileState.set(profile.id,{
    state:{...state,hits:state.hits.map(result=>result.id),popover:null},
    search:input.value,camera:camera.state(),directions:directions.snapshot(),
  });
  const remembered=profileState.get(id);
  camera.finish();
  profile=next;
  indexProfile();
  Object.assign(state,cleanState(),remembered?.state,{
    compact:state.compact,
    hits:(remembered?.state.hits || []).map(id=>byId.get(id)).filter(Boolean),
  });
  input.value=remembered?.search || '';
  loadProfileHistory();
  directions.load(remembered?.directions);
  drawRegions();
  drawRecentPreview();
  showPopover(null);
  syncNavigation();
  drawPanel(false);
  updateMap();
  if (remembered) camera.restore(remembered.camera);
  else camera.fit(extent,{duration:0,padding:fitPadding()});
  try { localStorage.setItem('atlas-cell',id); } catch {}
  announce(profile.name);
  $('context').focus({preventScroll:true});
}
function select(id, frame) {
  const record=byId.get(id);
  if (!record) return;
  if (state.mode==='search' && !state.selected && state.hits.includes(record)) rememberSearch(state.query);
  if (record.type==='pathway') { selectRoute(record.route); return; }
  window.clearTimeout(searchTimer);
  state.selected=id;
  syncNavigation();
  remember(recentKey(record));
  if (frame) focus([record],42,record.type==='local'?1.35:Math.max(.92,camera.state().k));
  updateMap();
  drawPanel();
  announce(record.name+' selected');
}
function selectRoute(id) {
  if (!routes[id]) return;
  tracker.close();
  state.route=id;
  state.routeSection=-1;
  state.selected=null;
  if (state.mode!=='recents' && state.mode!=='directions') {
    openPathwayGroups.clear();
    state.mode='directions';
  }
  directions.reset();
  resetSearch();
  syncNavigation();
  remember('pathway:'+id);
  focusPathwaySection();
  updateMap();
  drawPanel();
  announce(routes[id].name+' selected');
}
function focusPathwaySection() {
  const route=routes[state.route];
  const display=routeView(route);
  focusRoute(reactionSteps(route),display && {display});
}
function selectPathwaySection(index) {
  const part=routeView(routes[state.route],index);
  if (!part) return;
  state.routeSection=index;
  for (const button of panel.querySelectorAll('[data-action="route-section"]')) {
    button.setAttribute('aria-pressed',String(Number(button.dataset.id)===index));
  }
  updateMap();
  focusPathwaySection();
  announce(index<0?'All sections highlighted':pathwaySectionName(part)+' highlighted');
}
function focusRoute(steps, computed) {
  if (computed?.display) {
    const stations=computed.display.stations.map(id=>byId.get('node:'+id)).filter(Boolean);
    const ends=(computed.display.points || []).map(point=>({point}));
    const local=(computed.display.local || []).map(id=>byId.get(id));
    focus([...stations,...ends,...local],26,1.05,computed.display);
    return;
  }
  const routeEntities = records.filter(r=>r.type==='reaction' && steps[r.reaction]);
  const points = routeEntities.flatMap(r=>r.core.map(p=>byId.get('node:'+p))).filter(Boolean);
  if (profile.geography.plateScale) {
    for (const record of routeEntities) {
      const road=profile.geography.streets[profile.geography.representatives[record.reaction] || record.reaction];
      if (!road) continue;
      for (const part of [road,...road.extra]) for (const name of [part.from,part.to]) {
        if (name) points.push(byId.get('node:'+name));
      }
    }
  }
  if (computed) points.push(...records.filter(r=>r.type==='local' && steps[r.reaction] &&
    (r.pool===computed.from || r.pool===computed.to)));
  focus([...routeEntities,...points],26,1.05);
}
function highlightDirections() {
  const route=directions.current();
  updateMap();
  if (route) {
    focusRoute(route.steps,route);
    announce('Route '+directions.routeNumber()+' highlighted, '+route.stepCount+' '+(route.stepCount===1?'step':'steps'));
  }
}
function resetSearch() {
  window.clearTimeout(searchTimer);
  input.value='';
  state.query='';
  state.hits=[];
  dismissSuggestions(input);
}
function setSearch(value, frame = true) {
  window.clearTimeout(searchTimer);
  input.value=value;
  state.query=value.trim();
  state.selected=null;
  const words=normalize(state.query).split(/\s+/).filter(Boolean);
  state.hits=words.length?searchIndex.filter(([,haystack])=>words.every(word=>haystack.includes(word))).map(([r])=>r):[];
  updateMap();
  drawPanel(false);
  if (frame && state.hits.length) searchTimer=window.setTimeout(()=>{ focus(state.hits); },150);
  if (state.query) announce(state.hits.length+' matching results');
}
function closePane() {
  tracker.close();
  const mode=inSearch()?'search':state.mode;
  state.selected=null;
  state.route=null;
  state.mode=null;
  directions.reset();
  resetSearch();
  syncNavigation();
  updateMap();
  const button=$(mode==='search'?'open-search':mode==='directions'?'directions':mode==='recents'?'open-recents':'hide-panel');
  (narrow.matches && !button.getClientRects().length?sheetHandle:button).focus({preventScroll:true});
}
function returnWithinPane() {
  if (tracker.session()) {
    tracker.close();
    if (state.route) focusPathwaySection();
    else if (directions.current()) highlightDirections();
    updateMap();
    drawPanel();
    panel.scrollTop=trackerReturnScroll;
    (panel.querySelector(state.route?'[data-action="track-pathway"]':'.route-card[data-current] .route-info') ||
      $('pane-title')).focus({preventScroll:true});
    return;
  }
  if (state.selected) state.selected=null;
  else if (state.route) state.route=null;
  else if (state.mode==='recent-searches') state.mode='search';
  syncNavigation();
  updateMap();
  drawPanel();
  (state.mode==='search' && !state.route?input:$('pane-title')).focus({preventScroll:true});
}
function openMode(mode, toggle = true) {
  tracker.close();
  if (toggle && state.mode===mode && !state.selected && !state.route) { closePane(); return; }
  state.selected=null;
  state.route=null;
  if (mode==='directions') openPathwayGroups.clear();
  else directions.reset();
  if (mode!=='search') resetSearch();
  state.mode=mode;
  if (narrow.matches) portraitSheet.expandForInput();
  syncNavigation();
  updateMap();
  drawPanel();
  if (mode==='search') input.focus({preventScroll:true});
  else if (mode==='recent-searches') $('pane-title').focus({preventScroll:true});
  else if (narrow.matches) $('close-pane').focus();
}
$('open-search').addEventListener('click',()=>openMode('search'));
$('directions').addEventListener('click',()=>openMode('directions'));
$('open-recents').addEventListener('click',()=>openMode('recents'));
function runSearch(query) {
  state.mode='search';
  syncNavigation();
  rememberSearch(query.trim());
  setSearch(query,false);
  focus(state.hits);
  input.focus({preventScroll:true});
}
$('search-form').addEventListener('submit',e=>{
  e.preventDefault();
  runSearch(input.value);
});
input.addEventListener('input',()=>setSearch(input.value));
input.addEventListener('keydown',event=>handleSuggestionKey(event,showSearchResults,option=>option.click()));
function reopenSearchResults() {
  if (state.hits.length && input.getAttribute('aria-expanded')==='false') showSearchResults();
}
input.addEventListener('focus',reopenSearchResults);
input.addEventListener('click',reopenSearchResults);
$('clear-search').addEventListener('click',()=>{ setSearch(''); input.focus(); });
function handleRow(e) {
  const button=e.target.closest('[data-action]');
  if (!button) return;
  const {action,id}=button.dataset;
  switch (action) {
    case 'route': selectRoute(id); break;
    case 'route-section': selectPathwaySection(Number(id)); break;
    case 'track-pathway': openTracker(routes[state.route]); break;
    case 'entity': select(id,true); break;
    case 'region': camera.fit(regions[id],{padding:24}); break;
    case 'open-search-history': openMode('recent-searches'); break;
    case 'repeat-search': runSearch(id); break;
    case 'clear-history': clearHistory(button); break;
  }
  if (e.detail===0 && (action==='route' || action==='entity')) {
    $('pane-title').focus({preventScroll:true});
  }
}
panel.addEventListener('click',handleRow);
function setDisclosure(button, open) {
  button.setAttribute('aria-expanded',String(open));
  $(button.getAttribute('aria-controls')).inert=!open;
}
panel.addEventListener('click',event=>{
  const toggle=event.target.closest('[data-disclosure]');
  if (!toggle) return;
  const open=toggle.getAttribute('aria-expanded')==='false';
  if (open) {
    const previous=toggle.closest('.regulation-list')?.querySelector('[aria-expanded="true"]');
    if (previous) setDisclosure(previous,false);
  }
  setDisclosure(toggle,open);
  if (toggle.hasAttribute('data-pathway-group')) {
    const index=Number(toggle.dataset.pathwayGroup);
    if (open) openPathwayGroups.add(index);
    else openPathwayGroups.delete(index);
  }
});
const searchResults=$('search-results');
searchResults.addEventListener('click',handleRow);
searchResults.addEventListener('pointerdown',event=>{
  if (event.target.closest('[role="option"]')) event.preventDefault();
});
sidebar.addEventListener('click',handleRow);
function selectFromMap(entity, frame) {
  tracker.close();
  if (state.route && byId.get(entity.dataset.entity)?.route!==state.route) state.route=null;
  select(entity.dataset.entity,frame);
}
map.addEventListener('click', e=>{
  const entity=camera.clickTarget(e).closest('[data-entity]');
  if (entity) selectFromMap(entity,false);
  else if (state.route) {
    state.selected=null;
    returnWithinPane();
  }
  else if (state.selected) {
    if (hasBack()) returnWithinPane();
    else closePane();
  }
});
map.addEventListener('keydown',e=>{
  const entity=e.target.closest('[data-entity]');
  if (entity && (e.key==='Enter' || e.key===' ')) { e.preventDefault(); selectFromMap(entity,true); }
});
document.addEventListener('pointerdown',e=>{
  if (!searchResults.hidden && !searchFields.contains(e.target)) dismissSuggestions(input);
  if (state.popover && !e.target.closest('#popover,#context,#legend')) showPopover(null);
  if (e.target.closest('#map')) window.clearTimeout(searchTimer);
});
map.addEventListener('wheel',()=>window.clearTimeout(searchTimer),{passive:true});
document.addEventListener('keydown',e=>{
  const editing=e.target.closest('input,select,textarea');
  if (e.key==='Escape') {
    if (state.popover) {
      const trigger=state.popover==='context'?$('context'):$('legend');
      showPopover(null);
      trigger.focus({preventScroll:true});
    } else if (hasPane()) closePane();
    return;
  }
  if (editing || e.metaKey || e.altKey || e.ctrlKey) return;
  const keys = {
    ArrowUp:()=>camera.pan(0,82), ArrowDown:()=>camera.pan(0,-82),
    ArrowLeft:()=>camera.pan(82,0), ArrowRight:()=>camera.pan(-82,0),
    '+':()=>camera.zoom(1.35),'=':()=>camera.zoom(1.35),'-':()=>camera.zoom(1/1.35),
    '0':()=>camera.fit(extent,{padding:fitPadding()}), '/':()=>openMode('search',false),
  };
  if (Object.hasOwn(keys,e.key) && (!e.key.startsWith('Arrow') || !e.target.closest('#navigation'))) { e.preventDefault(); keys[e.key](); }
});
let portraitLayout=narrow.matches;
const resize = new ResizeObserver(()=>{
  // Update the navigation and the camera in one pass. A separate media
  // query callback would overwrite the old center before we can use it.
  if (portraitLayout!==narrow.matches) {
    portraitLayout=narrow.matches;
    syncNavigation(true);
  } else if (portraitLayout) portraitSheet.sync();
  camera.resize();
});
drawRecentPreview();
syncNavigation();
drawPanel(false);
camera.fit(extent,{duration:0,padding:fitPadding()});
resize.observe(map);
