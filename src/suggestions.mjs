const listFor = input => document.getElementById(input.getAttribute('aria-controls'));

export function dismissSuggestions(input) {
  listFor(input).hidden = true;
  input.setAttribute('aria-expanded','false');
  input.removeAttribute('aria-activedescendant');
}

export function showSuggestions(input, markup) {
  const list = listFor(input);
  list.innerHTML = markup;
  list.scrollTop = 0;
  input.removeAttribute('aria-activedescendant');
  list.hidden = !markup;
  input.setAttribute('aria-expanded',String(!list.hidden));
}

export function handleSuggestionKey(event, suggest, choose) {
  if (event.isComposing) return;
  const input = event.target;
  const list = listFor(input);
  if (event.key==='Tab') dismissSuggestions(input);
  else if (event.key==='Escape' && !list.hidden) {
    dismissSuggestions(input);
    event.stopPropagation();
    event.preventDefault();
  } else if ((event.key==='ArrowDown' || event.key==='ArrowUp') && input.value.trim()) {
    if (list.hidden) suggest(input);
    const options = [...list.children];
    if (!options.length) return;
    event.preventDefault();
    const current = options.findIndex(option=>option.id===input.getAttribute('aria-activedescendant'));
    const step = event.key==='ArrowDown'?1:-1;
    const next = current<0?(step===1?0:options.length-1):(current+step+options.length)%options.length;
    options.forEach((option,i)=>option.setAttribute('aria-selected',String(i===next)));
    input.setAttribute('aria-activedescendant',options[next].id);
    options[next].scrollIntoView({block:'nearest'});
  } else if (event.key==='Enter' && !list.hidden) {
    const option = document.getElementById(input.getAttribute('aria-activedescendant'));
    if (option) {
      event.preventDefault();
      choose(option);
    }
  }
}
