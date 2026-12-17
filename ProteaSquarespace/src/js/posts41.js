async function posts({root,signal}){
 const grid=root.querySelector('#actualidad .v41-current-categories');
 async function read(url){
  const res=await fetch(url,{signal,credentials:'omit',cache:'no-cache'});
  if(!res.ok)throw Error('Blog '+res.status);
  const tmp=document.createElement('template');tmp.innerHTML=await res.text();return tmp.content;
 }
 function source(node){
  for(const raw of [node.querySelector('meta[property="og:image"]')?.content,...Array.from(node.querySelectorAll('img,[data-image]'),el=>el.dataset.src||el.dataset.image||el.getAttribute('src'))]){
   if(!raw)continue;
   try{const u=new URL(raw,location.origin);
    if(u.protocol==='https:'&&(u.origin===location.origin||/(^|\.)(squarespace\.com|squarespace-cdn\.com|sqspcdn\.com)$/.test(u.hostname)))return u.href;
   }catch{}
  }
 }
 const page=await read('/blog'),seen=new Set(),pending=[];
 for(const link of page.querySelectorAll('article.BlogList-item a.BlogList-item-title')){
  const url=new URL(link.getAttribute('href'),location.origin);
  if(signal.aborted)return;
  if(url.origin!==location.origin||!url.pathname.startsWith('/blog/')||seen.has(url.pathname))continue;
  seen.add(url.pathname);
  const article=link.closest('article'),card=document.createElement('a'),date=article.querySelector('time');
  card.href=url.pathname;card.className='v4-info-card';
  const title=document.createElement('h3');title.textContent=link.textContent.trim();
  if(date){const time=document.createElement('time');time.dateTime=date.dateTime;time.textContent=date.textContent.trim();card.append(time)}
  card.append(title);grid.append(card);
  const display=src=>{
   if(!src||signal.aborted)return;
   const img=new Image();img.loading='lazy';img.decoding='async';img.alt='';img.className='pv-cover';
   img.onerror=()=>img.remove();img.src=src;card.prepend(img);
  };
  const thumbnail=source(article);
  if(thumbnail)display(thumbnail);
  else pending.push(read(url.pathname).then(doc=>display(source(doc))).catch(()=>{}));
  if(seen.size===4)break;
 }
 await Promise.all(pending);
}
