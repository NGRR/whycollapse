// Read the public listing in editorial order. Only text and local article paths are projected.
export async function blog({root,signal}) {
  const grid = root.querySelector('#actualidad .v41-current-categories');
  const response = await fetch('/blog',{signal,credentials:'omit',cache:'no-cache'});
  if (!response.ok) throw Error('Blog '+response.status);
  const template = document.createElement('template');
  template.innerHTML = await response.text();
  if(signal.aborted) return;
  for(const link of template.content.querySelectorAll('article.BlogList-item a.BlogList-item-title')){
    const url = new URL(link.getAttribute('href'),location.origin);
    if(url.origin!==location.origin || !url.pathname.startsWith('/blog/')) continue;
    const card = document.createElement('a');
    card.className='v4-info-card';
    card.href=url.pathname;
    const date=link.closest('article').querySelector('time');
    if(date){
      const stamp=document.createElement('time');
      stamp.dateTime=date.dateTime;
      stamp.textContent=date.textContent.trim();
      card.append(stamp);
    }
    const title=document.createElement('h3');
    title.textContent=link.textContent.trim();
    card.append(title);
    grid.append(card);
    if(grid.children.length===4) break;
  }
}
