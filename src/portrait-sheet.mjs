export function createPortraitSheet(atlas, handle, paneOpen, onChange) {
  const names = ['Compact','Medium','Expanded'];
  let stop = 0;
  let drag;

  function heights() {
    const height = atlas.clientHeight;
    const compact = paneOpen()?86:118;
    const expanded = Math.max(compact,height*.88);
    return [compact,Math.min(expanded,Math.max(compact,height*.42)),expanded];
  }
  function sync() {
    atlas.dataset.sheetStop = String(stop);
    atlas.style.setProperty('--sheet-height',heights()[stop]+'px');
    handle.setAttribute('aria-valuenow',String(stop));
    handle.setAttribute('aria-valuetext',names[stop]);
    handle.setAttribute('aria-controls',paneOpen()?'detail-pane':'sidebar');
  }
  function setStop(next) {
    stop = Math.max(0,Math.min(names.length-1,next));
    sync();
    onChange?.();
  }
  function clearDrag() {
    drag = null;
    atlas.classList.remove('sheet-dragging');
  }
  function dragHeight(event) {
    return Math.max(drag.heights[0],Math.min(drag.heights[2],drag.heights[stop]+drag.y-event.clientY));
  }

  handle.addEventListener('pointerdown',event=>{
    if (event.button!==0 || drag) return;
    drag = {id:event.pointerId,y:event.clientY,heights:heights(),moved:false};
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove',event=>{
    if (drag?.id!==event.pointerId) return;
    if (!drag.moved && Math.abs(event.clientY-drag.y)<4) return;
    drag.moved = true;
    atlas.classList.add('sheet-dragging');
    atlas.style.setProperty('--sheet-height',dragHeight(event)+'px');
  });
  handle.addEventListener('pointerup',event=>{
    if (drag?.id!==event.pointerId) return;
    const height = dragHeight(event);
    const next = drag.moved?drag.heights.reduce((closest,candidate,index,stops)=>
      Math.abs(candidate-height)<Math.abs(stops[closest]-height)?index:closest,stop
    ):(stop+1)%names.length;
    clearDrag();
    setStop(next);
  });
  function cancelDrag(event) {
    if (drag?.id!==event.pointerId) return;
    clearDrag();
    sync();
  }
  handle.addEventListener('pointercancel',cancelDrag);
  handle.addEventListener('lostpointercapture',cancelDrag);
  handle.addEventListener('keydown',event=>{
    const stops = {ArrowUp:stop+1,ArrowDown:stop-1,Home:0,End:2,Enter:(stop+1)%3,' ':(stop+1)%3};
    if (!Object.hasOwn(stops,event.key)) return;
    event.preventDefault();
    setStop(stops[event.key]);
  });

  return {sync,expandForInput() { if (stop===0) setStop(1); }};
}
