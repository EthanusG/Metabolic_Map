import { cellFrame, cellOutline } from './camera-bounds.mjs';
import { plateMinZoom, renderViewport, setDetail, sceneMargin, localDetailZoom, drawMotion, hideMotion } from './map.mjs';

const clamp = (v,min,max) => Math.max(min,Math.min(v,max));

export function createCamera(map, world, visibleArea, reducedMotion, getCell) {
  let view = { x:0, y:0, k:1 };
  let animation = 0, wheelTarget, destination;
  let interactionFrame = 0;
  let size, area, frame, outline, cell;
  const bounded=next=>frame ? frame.constrain(next) : next;
  function measureArea() {
    area=visibleArea(size);
    const data=getCell?.();
    if (!data) { frame=null; return; }
    if (cell!==data.geometry) {
      cell=data.geometry;
      outline=cellOutline(map,cell.nodes);
    }
    frame=cellFrame(area,cell.extent,data.padding,outline);
  }
  // Navigation can change the usable rectangle without resizing the SVG.
  // Preserve the current point in a close view and refit a full overview.
  function layoutChanged() {
    if (!size) return;
    const wasFit=frame && view.k<=frame.minimum+1e-8;
    const oldArea=area;
    measureArea();
    if (!frame || Object.keys(area).every(key=>area[key]===oldArea[key])) return;
    const next=bounded(wasFit ? {...view,k:frame.minimum} : view);
    if (Math.abs(next.x-view.x)+Math.abs(next.y-view.y)>.001 || next.k!==view.k) move(next,275);
  }
  let gesture;
  let suppressClick = false;
  const pointers = new Map();
  const plane=map.parentElement;
  plane.style.setProperty('--motion-margin',sceneMargin+'px');
  let painted,origin,settleTimer,movingInk=false,repick=false;

  function viewport() {
    // The atlas itself is stationary, even while the drawing is moving.
    // Cache its origin on resize instead of forcing layout in wheel events.
    origin=plane.parentElement.getBoundingClientRect();
    size={width:map.clientWidth,height:map.clientHeight};
    measureArea();
    return size;
  }

  // Reproject the center of the unobstructed map, including when the
  // inspector changes from a side pane to a bottom sheet. A fitted map
  // follows the new minimum. A reading view keeps its absolute zoom.
  function resize() {
    if (!size || !map.clientWidth || !map.clientHeight ||
        size.width===map.clientWidth && size.height===map.clientHeight) return;
    const oldCenter=center(),minimum=frame?.minimum, pending=destination;
    viewport();
    const nextCenter=center();
    function reframe(seed) {
      const k=minimum && seed.k<=minimum+1e-8 ? minZoom() : seed.k;
      return zoomFrom(k/seed.k,nextCenter,seed,oldCenter);
    }
    stop();
    // Recompute culling even when only the viewport edges have moved.
    render(reframe(view));
    if (pointers.size) gesture={view,...pointerSummary(),active:gesture.active};
    if (pending) move(reframe(pending.next),Math.max(0,pending.until-performance.now()),pending.wheel);
  }
  const local=e=>({x:e.clientX-origin.left,y:e.clientY-origin.top});

  function paint() {
    if (interactionFrame) cancelAnimationFrame(interactionFrame);
    interactionFrame=0;
    clearTimeout(settleTimer);
    if (movingInk) hideMotion();
    movingInk=false;
    plane.style.removeProperty('transform');
    renderViewport(view,size || viewport());
    world.setAttribute('transform','translate('+view.x+' '+view.y+') scale('+view.k+')');
    setDetail(map,view.k,frame?.minimum ?? 0);
    painted=view;
  }
  function finish() {
    if (painted && view!==painted) paint();
  }
  function render(next) {
    view=next;
    paint();
  }
  function movingFrame() {
    if (!painted || !map.classList.contains('whole-cell')) return paint();
    const s=view.k/painted.k;
    // Changing symbol sizes invalidates thousands of SVG descendants.
    // Replay visible paths and move the curved names on their own layer.
    const focused=map.contains(document.activeElement) && document.activeElement!==map &&
      document.activeElement.matches(':focus-visible');
    // A pan at reading scale can move the exact, already painted SVG.
    if (!focused && (s!==1 || movingInk || view.k<localDetailZoom) && drawMotion(view,size)) {
      plane.style.removeProperty('transform');
      movingInk=true;
      return;
    }
    if (movingInk || s!==1 && (focused || view.k>=localDetailZoom)) return paint();
    // A pan or short fallback zoom can reuse the
    // existing layer. Rebase before any edge of the buffer comes into view.
    const x=view.x-painted.x*s,y=view.y-painted.y*s,margin=(sceneMargin-2)*s;
    if (s<.85 || s>1.18 || x>margin || y>margin ||
        x+(s-1)*size.width< -margin || y+(s-1)*size.height< -margin) return paint();
    plane.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+s+')';
  }
  function gestureFrame() {
    interactionFrame=0;
    movingFrame();
    if (painted!==view && !pointers.size) settleTimer=setTimeout(finish,96);
  }
  function renderGesture(next) {
    if (!map.classList.contains('has-plate')) return render(next);
    if (Math.abs(next.k-view.k)<1e-10 && Math.abs(next.x-view.x)+Math.abs(next.y-view.y)<.0001) return;
    // Accumulate each event at its own cursor position. Display at most
    // one frame per refresh and restore the exact SVG on release or idle.
    clearTimeout(settleTimer);
    view=next;
    if (!interactionFrame) interactionFrame=requestAnimationFrame(gestureFrame);
  }
  function stop() {
    if (animation) cancelAnimationFrame(animation);
    animation = 0;
    wheelTarget=undefined;
    destination=undefined;
  }
  function move(next, duration = 380, wheel = false) {
    next=bounded(next);
    stop();
    clearTimeout(settleTimer);
    if (interactionFrame) cancelAnimationFrame(interactionFrame);
    interactionFrame=0;
    if (Math.abs(view.k-next.k)<1e-10 && Math.abs(view.x-next.x)+Math.abs(view.y-next.y)<.0001) {
      finish();
      return;
    }
    if (!duration || reducedMotion.matches) {
      render(next);
      return;
    }
    if (wheel) wheelTarget=next;
    const from = view, start = performance.now();
    destination={next,until:start+duration,wheel};
    const tick = now => {
      const progress = clamp((now-start)/duration,0,1);
      const eased=wheel ? 1-(1-progress)**2 : progress*progress*(3-2*progress);
      // Equal zoom ratios get equal time. Use the same fraction for
      // translation so the map point under a zoom gesture stays fixed.
      const ratio=next.k/from.k;
      const t=frame && Math.abs(ratio-1)>.001 ? (ratio**eased-1)/(ratio-1) : eased;
      view={
        x:from.x + (next.x-from.x)*t, y:from.y + (next.y-from.y)*t,
        k:from.k + (next.k-from.k)*t,
      };
      if (progress<1) {
        movingFrame();
        animation=requestAnimationFrame(tick);
      } else {
        paint();
        stop();
      }
    };
    animation = requestAnimationFrame(tick);
  }
  function center() {
    return {x:(area.left+area.right)/2,y:(area.top+area.bottom)/2};
  }
  const minZoom=()=>frame?.minimum ?? (map.classList.contains('has-plate') ? plateMinZoom : .04);
  function fit(bounds, options = {}) {
    const [x1,y1,x2,y2] = bounds;
    viewport();
    const a=area, c=center();
    const margin = options.padding ?? 38;
    const k = clamp(Math.min((a.right-a.left-2*margin)/Math.max(1,x2-x1),
      (a.bottom-a.top-2*margin)/Math.max(1,y2-y1),options.max ?? 1.24),minZoom(),2.7);
    move({x:c.x-(x1+x2)*k/2,y:c.y-(y1+y2)*k/2,k}, options.duration);
  }
  function zoomFrom(factor, at, seed = view, origin = at) {
    const k = clamp(seed.k*factor,minZoom(),2.7);
    return bounded({ x:at.x-(origin.x-seed.x)*k/seed.k,y:at.y-(origin.y-seed.y)*k/seed.k,k });
  }
  const zoom = factor => move(zoomFrom(factor,center()),230);
  function pointerSummary() {
    const [a,b] = [...pointers.values()];
    return b ? {center:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},distance:Math.hypot(a.x-b.x,a.y-b.y)} : {center:a,distance:0};
  }
  map.addEventListener('wheel',e=>{
    e.preventDefault();
    const scale = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? 400 : 1;
    const delta=-e.deltaY*scale*(e.ctrlKey?.009:.00225);
    if (!delta) return;
    // Wheel detents can jump across several label layers in a single event.
    // Accumulate their exact destinations, including changes in focal point.
    // A trackpad or pinch already supplies its own intermediate frames.
    const target=zoomFrom(Math.exp(delta),local(e),wheelTarget || view);
    if (frame && !reducedMotion.matches && !e.ctrlKey && (wheelTarget || Math.abs(delta)>.09)) {
      move(target,170,true);
    } else {
      stop();
      renderGesture(target);
    }
  },{passive:false});
  map.addEventListener('dblclick',e=>{
    if (!e.target.closest('[data-entity]')) move(zoomFrom(1.45,local(e)),240);
  });
  // Dragging the map must pan it, not start a text selection over the SVG labels.
  map.addEventListener('selectstart',e=>e.preventDefault());
  map.addEventListener('pointerdown',e=>{
    if (e.button !== 0) return;
    stop();
    if (!pointers.size) {
      suppressClick=false;
      repick=painted!==view;
      finish();
    }
    pointers.set(e.pointerId,local(e));
    gesture = { view, ...pointerSummary(), active:pointers.size>1 };
  });
  map.addEventListener('pointermove',e=>{
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId,local(e));
    const now = pointerSummary();
    const dx=now.center.x-gesture.center.x, dy=now.center.y-gesture.center.y;
    if (!gesture.active && Math.hypot(dx,dy)<4) return;
    if (!map.hasPointerCapture(e.pointerId)) map.setPointerCapture(e.pointerId);
    gesture.active = true;
    suppressClick = true;
    map.classList.add('dragging');
    renderGesture(zoomFrom(gesture.distance ? now.distance/gesture.distance : 1,now.center,gesture.view,gesture.center));
  });
  function release(e) {
    if (!pointers.delete(e.pointerId)) return;
    if (pointers.size) gesture = { view, ...pointerSummary(), active:true };
    else {
      map.classList.remove('dragging');
      finish();
    }
  }
  map.addEventListener('pointerup',release);
  map.addEventListener('pointercancel',release);
  map.addEventListener('pointerleave',e=>{ if (!map.hasPointerCapture(e.pointerId)) release(e); });
  // A touch can start on a station or road. When capture transfers to the
  // map on drag, the old element's lostpointercapture bubbles through it.
  // Keep that finger in the gesture while the map owns the capture.
  map.addEventListener('lostpointercapture',e=>{
    if (!map.hasPointerCapture(e.pointerId)) release(e);
  });
  map.addEventListener('click',e=>{
    if (suppressClick) {
      e.stopImmediatePropagation();
      suppressClick = false;
    }
  },true);
  map.addEventListener('focusin',e=>{ if (e.target!==map) finish(); });
  return {
    viewport, fit, zoom, finish, layoutChanged, resize,
    // Pointer-down can interrupt a wheel gesture before the SVG has
    // caught up. Pick on the exact view even when the original target moved.
    clickTarget(event) {
      if (!repick || !event.detail) return event.target;
      repick=false;
      return document.elementFromPoint(event.clientX,event.clientY) || event.target;
    },
    pan(dx,dy) { move({...view,x:view.x+dx,y:view.y+dy},135); },
    state() { return {...view}; },
    restore(saved) { move({...saved},0); },
  };
}
