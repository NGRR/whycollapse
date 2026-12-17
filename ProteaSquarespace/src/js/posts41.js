async function posts({root,signal}){
 const grid=root.querySelector('#actualidad .v41-current-categories');
 async function read(url,json=false){
  const abort=new AbortController(),stop=()=>abort.abort();
  signal.addEventListener('abort',stop,{once:true});
  const timer=setTimeout(stop,9000);
  try{
  const res=await fetch(url,{signal:abort.signal,credentials:'same-origin',cache:'no-cache'});
  if(!res.ok)throw Error('Blog '+res.status);
  if(json)return await res.json();
  const tmp=document.createElement('template');tmp.innerHTML=await res.text();return tmp.content;
  }finally{clearTimeout(timer);signal.removeEventListener('abort',stop)}
 }
 function source(node){
  for(const raw of [node.querySelector('meta[property="og:image"]')?.content,...Array.from(node.querySelectorAll('img,[data-image]'),el=>el.dataset.src||el.dataset.image||el.getAttribute('src'))]){
   if(!raw)continue;
   try{const u=new URL(raw,location.origin);
    if(u.protocol==='https:'&&(u.origin===location.origin||/(^|\.)(squarespace\.com|squarespace-cdn\.com|sqspcdn\.com)$/.test(u.hostname)))return u.href;
   }catch{}
  }
 }
 const seen=new Set(),pending=[];
 function add(article,href,label){
  let url;
  try{url=new URL(href,location.origin)}catch{return}
  if(signal.aborted)return;
  if(!label||url.origin!==location.origin||!url.pathname.startsWith('/blog/')||seen.has(url.pathname)||seen.size>=4)return;
  seen.add(url.pathname);
  const card=document.createElement('a'),date=article.querySelector('time');
  card.href=url.pathname;card.className='v4-info-card';
  const title=document.createElement('h3');title.textContent=label;
  if(date){const time=document.createElement('time');time.dateTime=date.dateTime;time.textContent=date.textContent.trim();card.append(time)}
  card.append(title);grid.append(card);
  const display=src=>{
   if(!src||signal.aborted)return;
   const img=new Image();img.decoding='async';img.alt='';img.className='pv-cover';
   img.onerror=()=>img.remove();img.src=src;card.prepend(img);
  };
  const thumbnail=source(article);
  if(thumbnail)display(thumbnail);
  else pending.push(read(url.pathname).then(doc=>display(source(doc))).catch(()=>{}));
 }
 const notice=document.createElement('p');
 notice.setAttribute('role','status');notice.textContent='Cargando artículos…';grid.before(notice);
 try{
  const page=await read('/blog');
  for(const a of page.querySelectorAll('article a.BlogList-item-title,article h1 a,article h2 a,article .blog-title a')){
   add(a.closest('article'),a.getAttribute('href'),a.textContent.trim());
  }
 }catch{}
 if(!seen.size&&!signal.aborted)try{
  const feed=await read('/blog?format=json',true);
  for(const item of feed.items||[]){
   const article=document.createElement('article');
   if(item.assetUrl){const img=new Image();img.dataset.src=item.assetUrl;article.append(img)}
   if(item.publishOn){const d=new Date(item.publishOn);if(!isNaN(d)){const t=document.createElement('time');t.dateTime=d.toISOString();t.textContent=d.toLocaleDateString('es-CL',{dateStyle:'long'});article.append(t)}}
   add(article,item.fullUrl,item.title);
  }
 }catch{}
 if(seen.size)notice.remove();
 else if(!signal.aborted){
  notice.textContent='Puedes consultar las publicaciones directamente en el blog. ';
  const retry=document.createElement('button');retry.className='v4-text-link';retry.type='button';retry.textContent='Reintentar';
  retry.onclick=()=>{notice.remove();posts({root,signal})};notice.append(retry);
 }
 await Promise.all(pending);
}
