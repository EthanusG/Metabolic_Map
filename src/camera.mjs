import { plateMinZoom, renderViewport, setDetail } from './map.mjs';

const clamp = (v,min,max) => Math.max(min,Math.min(v,max));

export function createCamera(map, world, visibleArea, reducedMotion) {
  let view = { x:0, y:0, k:1 };
  let animation = 0;
  let interactionFrame = 0;
  let size;
  let gesture;
  let suppressClick = false;
  const pointers = new Map();
  function viewport() {
    size={width:map.clientWidth,height:map.clientHeight};
    return size;
  }
  const local = e => {
    const box = map.getBoundingClientRect();
    return { x:e.clientX-box.left, y:e.clientY-box.top };
  };
  function paint() {
    interactionFrame = 0;
    renderViewport(view,size || viewport());
    world.setAttribute('transform','translate('+view.x+' '+view.y+') scale('+view.k+')');
    setDetail(map,view.k);
  }
  function render(next) {
    if (interactionFrame) cancelAnimationFrame(interactionFrame);
    view = next;
    paint();
  }
  function renderGesture(next) {
    if (!map.classList.contains('has-plate')) {
      render(next);
      return;
    }
    // Accumulate each event at its own cursor position, and paint the latest view.
    view = next;
    if (!interactionFrame) interactionFrame = requestAnimationFrame(paint);
  }
  function stop() {
    if (animation) cancelAnimationFrame(animation);
    animation = 0;
  }
  function move(next, duration = 380) {
    stop();
    if (!duration || reducedMotion.matches) {
      render(next);
      return;
    }
    const from = view, start = performance.now();
    const tick = now => {
      const progress = Math.min(1,(now-start)/duration);
      const t = progress*progress*(3-2*progress);
      render({
        x:from.x + (next.x-from.x)*t, y:from.y + (next.y-from.y)*t,
        k:from.k + (next.k-from.k)*t,
      });
      if (progress<1) animation=requestAnimationFrame(tick);
      else stop();
    };
    animation = requestAnimationFrame(tick);
  }
  function area() {
    return visibleArea(viewport());
  }
  function center() {
    const a = area();
    return { x:(a.left+a.right)/2, y:(a.top+a.bottom)/2 };
  }
  // The approved hepatocyte overview fills the view vertically. Users can
  // pan across it to see the sides of the cell.
  const minZoom = () => map.classList.contains('has-plate') ? plateMinZoom : .04;
  function fit(bounds, options = {}) {
    const [x1,y1,x2,y2] = bounds;
    const a = area(), c = center();
    const margin = options.padding ?? 38;
    const k = clamp(Math.min((a.right-a.left-2*margin)/Math.max(1,x2-x1),
      (a.bottom-a.top-2*margin)/Math.max(1,y2-y1),options.max ?? 1.24),minZoom(),2.7);
    move({x:c.x-(x1+x2)*k/2,y:c.y-(y1+y2)*k/2,k}, options.duration);
  }
  function zoomFrom(factor, at, seed = view, origin = at) {
    const k = clamp(seed.k*factor,minZoom(),2.7);
    return { x:at.x-(origin.x-seed.x)*k/seed.k,y:at.y-(origin.y-seed.y)*k/seed.k,k };
  }
  const zoom = factor => move(zoomFrom(factor,center()),230);
  function pointerSummary() {
    const [a,b] = [...pointers.values()];
    return b ? {center:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},distance:Math.hypot(a.x-b.x,a.y-b.y)} : {center:a,distance:0};
  }
  map.addEventListener('wheel',e=>{
    e.preventDefault();
    stop();
    const scale = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? 400 : 1;
    renderGesture(zoomFrom(Math.exp(-e.deltaY*scale*(e.ctrlKey?.009:.00225)),local(e)));
  },{passive:false});
  map.addEventListener('dblclick',e=>{
    if (!e.target.closest('[data-entity]')) move(zoomFrom(1.45,local(e)),240);
  });
  // Dragging the map must pan it, not start a text selection over the SVG labels.
  map.addEventListener('selectstart',e=>e.preventDefault());
  map.addEventListener('pointerdown',e=>{
    if (e.button !== 0) return;
    stop();
    if (!pointers.size) suppressClick = false;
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
    else map.classList.remove('dragging');
  }
  map.addEventListener('pointerup',release);
  map.addEventListener('pointercancel',release);
  map.addEventListener('pointerleave',e=>{ if (!map.hasPointerCapture(e.pointerId)) release(e); });
  map.addEventListener('lostpointercapture',release);
  map.addEventListener('click',e=>{
    if (suppressClick) {
      e.stopImmediatePropagation();
      suppressClick = false;
    }
  },true);
  return {
    viewport, fit, zoom,
    pan(dx,dy) { move({...view,x:view.x+dx,y:view.y+dy},135); },
    state() { return {...view}; },
    restore(saved) { move({...saved},0); },
  };
}
