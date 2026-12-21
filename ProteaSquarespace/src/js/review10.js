function review10(root){
 const q=s=>root.querySelector(s), home=q('#actualidad .v41-current-categories'), dialog=q('.pv8-blog'),rail=q('.section-rail');
 if(!home||!dialog||!rail||q('[data-pv10]'))return;
 const make=(tag,cls,text)=>{const el=document.createElement(tag);el.className=cls;if(text)el.textContent=text;return el};
 const style=make('style','');style.dataset.pv10='';
 style.textContent=/*CSS*/'';
 root.append(style);
 const back=make('button','pv10-return','← Volver'),stack=[];
 back.type='button';back.hidden=true;q('.pv-body').append(back);
 let banner;
 function place(){
  const next=document.querySelector('.gdpr-cookie-banner.BOTTOM,.sqs-cookie-banner-v2.BOTTOM');
  if(banner!==next){
   if(banner)resize.unobserve(banner);
   banner=next;
   if(banner)resize.observe(banner);
  }
  const bounds=banner?.getBoundingClientRect();
  const bottom=bounds?.height&&bounds.bottom>0?Math.max(0,innerHeight-bounds.top):0;
  back.style.setProperty('--edge',Math.round(rail.getBoundingClientRect().right)+'px');
  back.style.setProperty('--notice',Math.ceil(bottom)+'px');
 }
 const resize=new ResizeObserver(place);resize.observe(rail);place();
 const watcher=new MutationObserver(()=>{
  if(!back.isConnected){watcher.disconnect();resize.disconnect();return}
  if(!banner?.isConnected||!back.hidden)place();
 });
 watcher.observe(document.body,{childList:true,subtree:true});
 const targets=[...root.querySelectorAll('section[id],#equipo, .v3-content [id]')];
 function snapshot(){
  const y=scrollY;
  const anchor=targets.filter(e=>e.offsetHeight&&e.getBoundingClientRect().top<innerHeight*.38)
   .sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top)[0];
  return {y,anchor,offset:anchor?.getBoundingClientRect().top,url:location.href,focus:root.activeElement};
 }
 function sync(){
  const point=stack.at(-1);
  back.hidden=!point;if(point)place();
  if(point)back.title=point.article?'Volver a la publicación':'Volver al punto de lectura';
 }
 let readerPoint=null;
 root.addEventListener('click',e=>{
  if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest('a[href^="#"]');
  if(!a||!a.hash||!root.getElementById(a.hash.slice(1)))return;
  if(dialog.contains(a)){
   if(a.hash!=='#actualidad'){
    const link=dialog.querySelector('.pv8-story .pv8-more');
    readerPoint={article:link?.pathname||'/blog',top:dialog.scrollTop};
   }
   return;
  }
  const point=snapshot(),last=stack.at(-1);
  if(!readerPoint&&last&&!last.article&&Math.abs(last.y-point.y)<6)return;
  stack.push({...point,...readerPoint});readerPoint=null;
  if(stack.length>24)stack.shift();sync();
 },true);
 back.onclick=()=>{
  const p=stack.pop();sync();if(!p)return;
  if(p.focus?.isConnected&&p.focus.offsetWidth)p.focus.focus({preventScroll:true});
  history.replaceState(history.state,'',p.url);
  const top=p.anchor?.offsetHeight?scrollY+p.anchor.getBoundingClientRect().top-p.offset:p.y;
  window.scrollTo({top,behavior:'instant'});
  if(p.article){
   const a=make('a','');a.href=p.article;a.hidden=true;
   a.append(make('h3','',posts.find(x=>x.path===p.article)?.title||'Actualidad'));
   home.parentElement.append(a);a.click();a.remove();
   const restore=()=>{if(dialog.open)dialog.scrollTop=p.top};
   restore();const ro=new ResizeObserver(restore);ro.observe(inner);
   const stop=()=>ro.disconnect();dialog.addEventListener('close',stop,{once:true});setTimeout(stop,3500);
  }
 };
 const inner=dialog.querySelector('.pv8-in'), feed=make('div','pv10-feed');
 home.before(feed);
 const dateFmt=new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
 let posts=[];
 function parse(row){
  const link=row.querySelector('a.BlogList-item-title,h2 a');if(!link)return;
  const u=new URL(link.getAttribute('href'),location.origin);
  if(u.origin!==location.origin||!u.pathname.startsWith('/blog/'))return;
  const tags=[...row.classList,...Array.from(row.querySelectorAll('a[rel=tag],a[href*="/category/"],a[href*="/tag/"]'),e=>e.textContent.trim())]
   .map(s=>s.toLowerCase().replace(/^(tag|category)-/,''));
  const img=row.querySelector('img'),date=row.querySelector('time')?.dateTime||'';
  return {path:u.pathname,title:link.textContent.trim(),date,ts:Date.parse(date)||0,
   type:tags.some(t=>/^noticias?$/.test(t))?'Noticia':'Artículo',
   featured:tags.some(t=>/^(featured|is-featured|destacad[oa]s?)$/.test(t)),
   src:img?.dataset.src||img?.dataset.image||img?.getAttribute('src')};
 }
 function cover(post){
  const old=[...home.querySelectorAll('a')].find(a=>a.pathname===post.path)?.querySelector('img');
  const src=post.src||old?.src;if(!src)return;
  try{
   const u=new URL(src,location.origin);
   if(u.protocol!=='https:'||!(u.origin===location.origin||/(^|\.)(squarespace\.com|squarespace-cdn\.com|sqspcdn\.com)$/.test(u.hostname)))return;
   const img=new Image();img.loading='lazy';img.decoding='async';img.alt='';img.src=u.href;img.onerror=()=>img.remove();return img;
  }catch{}
 }
 function meta(p){
  const line=make('div','pv10-meta');
  line.append(make('span','',p.type));
  if(p.ts){const time=make('time','',dateFmt.format(p.ts));time.dateTime=p.date;line.append(time)}
  return line;
 }
 function card(p,a=make('a','')){
  a.href=p.path;a.className='pv10-card';a.replaceChildren();
  const frame=make('div','pv10-image'),img=cover(p);if(img)frame.append(img);
  const copy=make('div','pv10-copy');copy.append(meta(p),make('h3','',p.title));
  a.append(frame,copy);return a;
 }
 function controls(container,list,limit){
  const tools=make('div','pv10-tools'),grid=make('div','pv10-list');
  container.append(tools,grid);
  for(const type of ['Todo','Noticia','Artículo']){
   if(type!=='Todo'&&!list.some(x=>x.p.type===type))continue;
   const btn=make('button','',type==='Todo'?type:type+'s');btn.type='button';tools.append(btn);
   btn.onclick=()=>{
    for(const b of tools.children)b.setAttribute('aria-pressed',String(b===btn));
    grid.replaceChildren(...list.filter(x=>type==='Todo'||x.p.type===type).slice(0,limit).map(x=>x.a));
   };
  }
  tools.firstChild.click();if(tools.children.length<3)tools.hidden=true;
 }
 function paint(){
  if(!posts.length)return;
  feed.replaceChildren();controls(feed,posts.map(p=>({p,a:card(p)})),6);
  home.style.setProperty('display','none','important');
 }
 function editorial(){
  const grid=inner.querySelector('.pv8-grid'),story=inner.querySelector('.pv8-story');
  if(!posts.length)return;
  if(story&&!story.querySelector('.pv10-meta')){
   const post=posts.find(p=>p.path===story.querySelector('.pv8-more')?.pathname);
   if(!post)return;
   const title=story.querySelector('h2');title.before(meta(post));
   const pic=cover(post);if(pic){pic.className='pv10-cover';title.after(pic)}
   return;
  }
  if(!grid||grid.dataset.done)return;
  const links=new Map([...grid.querySelectorAll('a')].map(a=>[a.pathname,a]));
  if(links.size<posts.length)return;
  const list=posts.filter(p=>links.has(p.path)).map(p=>({p,a:card(p,links.get(p.path))}));
  if(!list.length)return;
  grid.dataset.done='1';grid.classList.add('pv10-edition');grid.replaceChildren();
  const h=grid.parentElement.querySelector('h2');if(h)h.textContent='Noticias y artículos';
  const featured=list.filter(x=>x.p.featured).slice(0,3);
  const picks=featured.length?featured:list.slice(0,3);
  const lead=make('div','pv10-picks');
  for(const {p,a} of picks){const clone=card(p);clone.onclick=a.onclick;lead.append(clone)}
  grid.append(make('h3','pv10-label','Destacados'),lead,make('h3','pv10-label','Últimas publicaciones'));
  controls(grid,list,list.length);
 }
 new MutationObserver(editorial).observe(inner,{childList:true,subtree:true});
 new MutationObserver(()=>{if(posts.length)paint()}).observe(home,{childList:true,subtree:true});
 fetch('/blog',{cache:'no-cache',credentials:'omit'}).then(res=>{if(!res.ok)throw Error();return res.text()}).then(html=>{
  const template=document.createElement('template');template.innerHTML=html;
  const all=Array.from(template.content.querySelectorAll('article'),parse).filter(Boolean);
  posts=[...new Map(all.map(p=>[p.path,p])).values()].sort((a,b)=>b.ts-a.ts);
  paint();editorial();
 }).catch(()=>{home.style.removeProperty('display');feed.replaceChildren()});
}
