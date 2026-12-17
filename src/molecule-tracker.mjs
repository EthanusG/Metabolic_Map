import { renderMolecule } from './molecule-renderer.mjs';
import { carriedMoleculePairs } from './molecule-itinerary.mjs';
import { alignMolecules, atomMapping, groupPairs, markBonds, morphMolecules, poseMolecules,
  prepareDepiction } from './molecule-transition.mjs';

const duration=320;
const interval=1850;
const countText=n=>Number(n.toFixed(4))+'× ';

export function createMoleculeTracker(panel,{escape,reduceMotion,onStep}) {
  let session, timer, version=0, animations=[];
  let renderedKey, renderedFrame, poses=new WeakMap();
  const query=selector=>panel.querySelector(selector);
  const current=()=>session?.frames[session.index];

  function pause() {
    clearTimeout(timer);
    timer=undefined;
    if (session) session.playing=false;
    const button=query('[data-tracker="play"]');
    if (button) {
      button.textContent='Autoplay';
      button.setAttribute('aria-pressed','false');
    }
  }

  function clearAnimations() {
    for (const animation of animations) animation.cancel();
    animations=[];
  }

  function close() {
    pause();
    version++;
    clearAnimations();
    session=undefined;
    renderedKey=renderedFrame=undefined;
    poses=new WeakMap();
  }

  function open(frames) {
    close();
    session={frames,index:0,playing:false};
  }

  function render() {
    return '<div class="tracker">'+(current()
      ? '<section class="tracker-card" aria-labelledby="tracker-heading"><h3 id="tracker-heading">Molecule Tracker</h3>'+
        '<div class="tracker-progress"><span id="tracker-position" aria-live="polite"></span>'+
        '<div id="tracker-meter" class="tracker-meter" role="progressbar" aria-label="Route progress" aria-valuemin="0" aria-valuemax="1" aria-valuenow="0">'+
        '<span aria-hidden="true"></span></div></div>'+
        '<div class="tracker-titles"><p class="tracker-reaction" id="tracker-reaction"></p>'+
        [...new Set(session.frames.map(frame=>frame.title))].map(title=>
          '<p class="tracker-reaction" aria-hidden="true" data-title="'+escape(title)+'"></p>').join('')+'</div>'+
        '<div class="tracker-stage" id="tracker-stage" role="group" aria-label="Current molecular structures"></div>'+
        '<p class="tracker-bond-only" id="tracker-bond-only" hidden>Bond changes shown. Equivalent atoms are unassigned.</p>'+
        '<div class="tracker-controls">'+
        '<button class="action" type="button" data-tracker="back">Back</button>'+
        '<button class="action" type="button" data-tracker="play" aria-pressed="false">Autoplay</button>'+
        '<button class="action" type="button" data-tracker="forward">Forward</button></div></section>'
      : '<p class="tracker-unavailable">This pathway does not have an ordered sequence the tracker can display.</p>')+'</div>';
  }

  async function drawMolecules(frame, details, motion) {
    const stage=query('.tracker-stage'), request=++version;
    const key=JSON.stringify(frame.molecules.map(({chemical,part,structure,amount})=>
      [part || chemical,structure || chemical,amount]));
    const outgoing=query('.tracker-structures:not([aria-hidden])');
    // A transfer preserves the molecule, including its exact pose. Animate
    // only the changed bond annotations. Never dissolve an unchanged scaffold.
    if (key===renderedKey && outgoing) {
      const fade=motion && !reduceMotion.matches?duration:0;
      for (const [i,molecule] of frame.molecules.entries()) {
        const svg=outgoing.children[i].querySelector('svg');
        if (svg) animations.push(...markBonds(svg,details?.[molecule.part || molecule.chemical]?.changes,fade));
      }
      if (!poses.has(frame)) poses.set(frame,poses.get(renderedFrame));
      renderedFrame=frame;
      return;
    }
    const width=frame.molecules.length>1?Math.min(174,Math.max(148,Math.floor((stage.clientWidth-12)/2))):300;
    if (!stage.childElementCount) stage.textContent='Loading structures…';
    const drawings=await Promise.all(frame.molecules.map(molecule=>
      molecule.nameOnly?null:renderMolecule(molecule.structure || molecule.chemical,width).catch(()=>({error:true}))));
    if (request!==version || !stage.isConnected) return;

    const slide=document.createElement('div');
    slide.className='tracker-structures';
    slide.style.setProperty('--structures',frame.molecules.length>1?2:1);
    for (const [i,molecule] of frame.molecules.entries()) {
      const artwork=drawings[i], item=document.createElement('figure');
      item.className='tracker-molecule';
      item.dataset.chemical=molecule.chemical;
      item.dataset.part=molecule.part || molecule.chemical;
      item.dataset.amount=molecule.amount;
      if (artwork?.expanded) item.classList.add('tracker-molecule-expanded');
      const qualifier = molecule.structure ? molecule.example ?? 'Representative fragment' :
        /^(Shown in|R =)/.test(artwork?.abbreviation) ? artwork.abbreviation : '';
      const label=(Math.abs(molecule.amount-1)>1e-8?countText(molecule.amount):'')+molecule.name;
      item.innerHTML='<div class="tracker-art">'+(artwork?.svg || '<p>'+
        (artwork?.error?'Structure could not be loaded.':'Verified structure unavailable.')+'</p>')+'</div>'+
        '<figcaption><strong>'+escape(label)+'</strong>'+(qualifier?'<span>'+escape(qualifier)+'</span>':'')+'</figcaption>';
      const svg=item.querySelector('svg');
      if (svg) {
        svg.setAttribute('role','img');
        svg.setAttribute('aria-label',[molecule.name+' skeletal structure',artwork.abbreviation].filter(Boolean).join('. '));
        prepareDepiction(svg,artwork.rings);
        markBonds(svg,details?.[molecule.part || molecule.chemical]?.changes);
      }
      slide.append(item);
    }
    if (!frame.molecules.length) slide.textContent='No tracked molecular product for this step.';
    const animate=outgoing && !reduceMotion.matches;
    const height=animate?stage.getBoundingClientRect().height:0;
    const opacity=animate?Number(getComputedStyle(outgoing).opacity):0;
    const reverse=motion?.reverse;
    const reactionFrame=reverse?motion.previous:frame;
    const adjacent=Boolean(motion && motion.previous===renderedFrame);
    const matchesDepiction=!motion?.mapping?.explicit || reactionFrame.explicit;
    const mapping=adjacent && matchesDepiction?motion.mapping:undefined;
    const [earlier,later]=reverse?[frame,renderedFrame]:[renderedFrame,frame];
    const pairs=adjacent?[...carriedMoleculePairs(earlier,later),...groupPairs(earlier,later)]:[];
    const carried=reverse?pairs.map(([a,b,left,right])=>[b,a,right,left]):pairs;
    clearAnimations();
    stage.replaceChildren(slide);
    renderedKey=drawings.some(drawing=>drawing?.error)?undefined:key;
    renderedFrame=frame;
    if (outgoing) {
      const targetHeight=animate?stage.getBoundingClientRect().height:0;
      outgoing.inert=true;
      outgoing.setAttribute('aria-hidden','true');
      stage.prepend(outgoing);
      const from=(reverse?mapping?.after:mapping?.before) || {};
      const to=(reverse?mapping?.before:mapping?.after) || {};
      const hasMotion=Boolean(mapping || carried.length);
      if (!poses.has(frame)) poses.set(frame,hasMotion?alignMolecules(outgoing,slide,from,to,carried):null);
      poseMolecules(slide,poses.get(frame));
      if (reduceMotion.matches) {
        outgoing.remove();
        return;
      }
      if (mapping) for (const item of outgoing.children) {
        const svg=item.querySelector('svg');
        const changes=from[item.dataset.part]?.changes;
        if (svg && changes) markBonds(svg,changes);
      }
      const morphDuration=520;
      const morph=hasMotion && morphMolecules(stage,outgoing,slide,from,to,carried,morphDuration);
      const fade={duration:morph?morphDuration:duration,easing:'ease'};
      const old=outgoing.animate(morph?[
        {opacity},{opacity:0,offset:.38},{opacity:0},
      ]:[{opacity},{opacity:0}],fade);
      const incoming=slide.animate(morph?[
        {opacity:0},{opacity:0,offset:.62},{opacity:1},
      ]:[{opacity:0},{opacity:1}],fade);
      animations=[old,incoming];
      if (morph) animations.push(morph);
      // Fit the controls to split/merge frames without snapping them past the
      // pointer. Measure both slides before the canvas starts moving.
      const resize=height!==targetHeight && stage.animate(
        [{height:height+'px'},{height:targetHeight+'px'}],
        {duration:fade.duration,easing:'ease-in-out',fill:'forwards'});
      if (resize) animations.push(resize);
      old.onfinish=()=>{
        outgoing.remove();
        if (resize) resize.cancel();
      };
    } else {
      if (!poses.has(frame)) poses.set(frame,null);
      poseMolecules(slide,poses.get(frame));
    }
  }

  function paint(motion) {
    const frame=current();
    if (!frame) return;
    const {index,frames}=session, {ordinal,total,before}=frame;
    query('#tracker-position').textContent=index
      ? (before?'Before step ':'Step ')+ordinal+' of '+total
      : 'Start · '+total+(total===1?' step':' steps');
    query('#tracker-reaction').textContent=frame.title;
    const meter=query('#tracker-meter');
    const completed=before?ordinal-1:ordinal, maximum=total || 1;
    meter.setAttribute('aria-valuemax',maximum);
    meter.setAttribute('aria-valuenow',completed);
    meter.style.setProperty('--tracker-progress',completed/maximum);
    query('[data-tracker="back"]').disabled=index===0;
    query('[data-tracker="forward"]').disabled=index===frames.length-1;
    const mapping=atomMapping(frame);
    query('#tracker-bond-only').hidden=!(mapping?.bondOnly || frame.bondOnly);
    // The settled view must agree when arriving via Back or Forward.
    const details=mapping?.after || frame.beforeDetails;
    void drawMolecules(frame,details,motion);
  }

  function move(index) {
    if (!session || index<0 || index>=session.frames.length || index===session.index) return;
    const previous=current(), reverse=index<session.index;
    const adjacent=Math.abs(index-session.index)===1;
    session.index=index;
    paint(adjacent?{previous,reverse,mapping:atomMapping(reverse?previous:current())}:undefined);
    onStep(current());
  }

  function schedule() {
    if (session.index===session.frames.length-1) {
      pause();
      return;
    }
    timer=setTimeout(()=>{
      move(session.index+1);
      schedule();
    },interval);
  }

  panel.addEventListener('click',event=>{
    const button=event.target.closest('[data-tracker]');
    if (!session || !button) return;
    const playing=session.playing;
    pause();
    switch (button.dataset.tracker) {
      case 'back': move(session.index-1); break;
      case 'forward': move(session.index+1); break;
      case 'play':
        if (playing) return;
        if (session.index===session.frames.length-1) move(0);
        session.playing=true;
        button.setAttribute('aria-pressed','true');
        button.textContent='Pause';
        schedule();
    }
  });

  document.addEventListener('visibilitychange',()=>{
    if (document.hidden && session?.playing) pause();
  });
  reduceMotion.addEventListener('change',event=>{
    if (event.matches) {
      clearAnimations();
      query('.tracker-structures[aria-hidden]')?.remove();
    }
  });

  return {open,close,current,session:()=>session,render,paint};
}
