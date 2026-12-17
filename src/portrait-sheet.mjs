export function createPortraitSheet(atlas, handle, paneOpen, onChange, reducedMotion) {
  const names = ['Compact','Medium','Expanded'];
  const navigation = handle.parentElement;
  const settings = atlas.querySelector('.right-controls');
  const zoom = atlas.querySelector('.map-controls');
  const popover = atlas.querySelector('#popover');
  let stop = 0, heights, stripAt, stripInset;
  let drag, scroll, frame = 0, presented = 0;

  // Measure only on a change of layout. Reserve one row for every control
  // even in a short landscape viewport with the sheet fully expanded.
  function measure() {
    const style = getComputedStyle(atlas);
    const button = parseFloat(style.getPropertyValue('--map-button'));
    const margin = parseFloat(style.getPropertyValue('--map-margin'));
    const gap = parseFloat(style.getPropertyValue('--control-gap'));
    const height = atlas.clientHeight;
    stripAt = height - (5*button + 2*margin + 2*gap);
    stripInset = margin + button + gap;
    const expanded = Math.min(height*.88,height-button-2*margin);
    const compact = Math.min(paneOpen()?86:118,expanded);
    heights = [compact,Math.min(expanded,Math.max(compact,height*.42)),expanded];
  }

  function controls(height) {
    const strip = height > stripAt;
    settings.classList.toggle('control-strip',strip);
    zoom.classList.toggle('control-strip',strip);
    zoom.style.transform = strip?'':'translate3d(0,'+(-height)+'px,0)';
  }

  // Giving the scroller its full height would clamp a reader near the
  // bottom of a list immediately. Reserve the hidden space once, then
  // let the list follow the sheet only until the last row is in view.
  function holdScroll() {
    const list = navigation.querySelector(paneOpen()?'.panel-content':'.sidebar-scroll');
    const top = list.scrollTop;
    if (top<=0) return;
    const end = presented+list.scrollHeight-list.clientHeight;
    if (end-heights[2]>=top) return;
    scroll = {list,top,end};
    list.style.setProperty('--sheet-tail',Math.ceil(heights[2]-presented)+'px');
  }

  function positionScroll(height,release=false) {
    if (!scroll) return;
    const {list,top,end} = scroll;
    list.scrollTop = Math.max(0,Math.min(top,end-height));
    if (release) {
      list.style.removeProperty('--sheet-tail');
      scroll = null;
    }
  }

  // During motion the sheet always has its full content height. Only the
  // two translated layers move. Never invalidate styles on the map root.
  function present(height) {
    if (!navigation.classList.contains('sheet-moving')) {
      holdScroll();
      navigation.classList.add('sheet-moving');
      navigation.style.height = heights[2]+'px';
    }
    positionScroll(height);
    presented = height;
    navigation.style.transform = 'translate3d(0,'+(heights[2]-height)+'px,0)';
    controls(height);
  }

  function settle() {
    frame = 0;
    presented = heights[stop];
    positionScroll(presented,true);
    navigation.style.height = presented+'px';
    navigation.style.transform = '';
    navigation.classList.remove('sheet-moving');
    popover.style.setProperty('--sheet-height',presented+'px');
    controls(presented);
    atlas.dataset.sheetStop = String(stop);
    handle.setAttribute('aria-valuenow',String(stop));
    handle.setAttribute('aria-valuetext',names[stop]);
    handle.setAttribute('aria-controls',paneOpen()?'detail-pane':'sidebar');
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (drag && handle.hasPointerCapture(drag.id)) handle.releasePointerCapture(drag.id);
    drag = null;
    if (handle.hidden) {
      positionScroll(presented,true);
      navigation.classList.remove('sheet-moving');
      navigation.style.height = navigation.style.transform = zoom.style.transform = '';
      settings.classList.remove('control-strip');
      zoom.classList.remove('control-strip');
      return;
    }
    measure();
    settle();
  }

  function setStop(next) {
    cancelAnimationFrame(frame);
    stop = Math.max(0,Math.min(names.length-1,next));
    const from = presented, to = heights[stop], start = performance.now();
    function finish() {
      settle();
      onChange();
    }
    if (reducedMotion.matches || Math.abs(to-from)<1) return finish();
    function animate(now) {
      const t = Math.min(1,Math.max(0,(now-start)/240));
      if (t===1) return finish();
      present(to+(from-to)*(1-t)**3);
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  function dragHeight(event) {
    return Math.max(heights[0],Math.min(heights[2],drag.from+drag.y-event.clientY));
  }

  handle.addEventListener('pointerdown',event=>{
    if (event.button!==0 || drag || !event.isPrimary) return;
    event.preventDefault();
    if (document.activeElement===handle) handle.blur();
    cancelAnimationFrame(frame);
    frame = 0;
    drag = {id:event.pointerId,y:event.clientY,from:presented,moved:false};
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove',event=>{
    if (drag?.id!==event.pointerId) return;
    if (!drag.moved && Math.abs(event.clientY-drag.y)<4) return;
    drag.moved = true;
    drag.height = dragHeight(event);
    if (!frame) frame = requestAnimationFrame(()=>{
      frame = 0;
      present(drag.height);
    });
  });
  handle.addEventListener('pointerup',event=>{
    if (drag?.id!==event.pointerId) return;
    const height = dragHeight(event);
    const next = drag.moved?heights.reduce((closest,candidate,index)=>
      Math.abs(candidate-height)<Math.abs(heights[closest]-height)?index:closest,stop
    ):(stop+1)%names.length;
    drag = null;
    setStop(next);
  });
  function cancelDrag(event) {
    if (drag?.id!==event.pointerId) return;
    drag = null;
    setStop(stop);
  }
  handle.addEventListener('pointercancel',cancelDrag);
  handle.addEventListener('lostpointercapture',cancelDrag);
  handle.addEventListener('keydown',event=>{
    const stops = {ArrowUp:stop+1,ArrowDown:stop-1,Home:0,End:2,Enter:(stop+1)%3,' ':(stop+1)%3};
    if (drag || !Object.hasOwn(stops,event.key)) return;
    event.preventDefault();
    setStop(stops[event.key]);
  });

  return {
    sync,
    expandForInput() { if (stop===0) stop=1; },
    get height() { return heights?.[stop]; },
    get topInset() { return heights?.[stop]>stripAt ? stripInset : 0; },
  };
}
