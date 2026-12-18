function setupReview8(ctx){
 const {root,body,listen,signal}=ctx;
 const q=s=>root.querySelector(s);
 const css=document.createElement('style');
 css.textContent=`
.pv-body.v3-preloading :is(.section-rail,.v4-mobile-header){visibility:hidden!important}.pv-body .pv-logo8{display:block!important;width:150px!important;height:auto!important;max-width:100%;filter:brightness(0) invert(1)}
.pv-body .v3-preloader__brand .pv-logo8{width:clamp(108px,12vw,178px)!important;max-width:none}
.pv-body .v4-mobile-header .pv-logo8{width:108px!important}
.pv-body .pv-hero8{position:absolute;top:clamp(20px,4vh,48px);left:5vw;z-index:6}
.pv-body .v3-thinking-photo.v41-marcelo-talk img{object-position:54% 20%!important}
.pv-body dialog.pv8{box-sizing:border-box;position:fixed;inset:0;margin:auto;color:white;background:#041944;border:1px solid #ffffff38;border-radius:20px;width:min(740px,95vw);max-width:none;max-height:92dvh;overflow:auto;overscroll-behavior:contain;padding:0;font-family:PV41Montserrat,Arial,sans-serif;scroll-padding:84px 0 28px}
.pv-body dialog.pv8:not([open]){display:none!important}
.pv-body dialog.pv8::backdrop{background:#010820d9}
.pv8 .pv8-head{position:sticky;top:0;z-index:12;background:#021133;display:flex;align-items:center;gap:18px;padding:15px 5%;border-bottom:1px solid #ffffff33}
.pv8 .pv8-head img.pv-logo8{width:100px!important}
.pv8 button.pv8-close{margin-left:auto;flex:none;background:none;border:1px solid #ffffff88;border-radius:50%;color:white;width:40px;height:40px;font:26px/1 Arial;cursor:pointer}
.pv8 .pv8-in{padding:clamp(18px,4vw,42px)}
.pv8 .pv8-in .v3-guided-contact{width:100%!important;max-width:none!important;margin:0!important}
.pv8 .pv8-in .contact-progress{position:static!important}
.pv-body dialog.pv8-blog{width:100vw;height:100dvh;max-height:100dvh;border:0;border-radius:0;background:#052878}
.pv8-blog nav{display:flex;overflow-x:auto;gap:22px;scrollbar-width:thin;align-items:center}
.pv8-blog nav a,.pv8-blog .pv8-more{font:600 13px/1.5 PV41Montserrat,Arial,sans-serif;color:white;white-space:nowrap;text-decoration:none}
.pv8-blog nav a:hover,.pv8-blog nav a[aria-current]{color:#ff732f}
.pv8-blog .pv8-in{margin:auto;max-width:1180px}
.pv8-blog .pv8-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(310px,100%),1fr));gap:22px;margin:24px 0}
.pv8-blog .pv8-grid a{display:block;background:#031d58;border:1px solid #ffffff40;border-radius:16px;overflow:hidden;color:#fff;text-decoration:none}
.pv8-blog .pv8-grid a:hover{border-color:#ff5a00}
.pv8-blog .pv8-grid img{width:100%;aspect-ratio:16/9;object-fit:cover}
.pv8-blog .pv8-grid h3{font-size:21px;line-height:1.3;color:white;margin:16px 20px 26px}
.pv8-blog .pv8-grid time{display:block;font-size:12px;letter-spacing:.06em;margin:18px 20px;color:#c1daff}
.pv8-blog .pv8-story{max-width:780px;margin:auto;font:400 18px/1.75 PV41Montserrat,Arial,sans-serif;overflow-wrap:anywhere}
.pv8-blog .pv8-story :is(p,li,h2,h3,blockquote){color:white}
.pv8-blog .pv8-story img{max-width:100%;height:auto;border-radius:12px}
.pv8-blog .pv8-story a{color:#ffd2b9;text-decoration:underline}
.pv8-blog h2{font-size:clamp(30px,4vw,54px);line-height:1.1;color:white}
.pv8-blog button.pv8-back{color:white;background:none;border:0;padding:8px 0 24px;cursor:pointer;font:inherit}
@media(max-width:959px){.pv-body .pv-hero8{display:none}.pv-body .v3-guided-contact :is(input,textarea,select){font-size:16px!important;scroll-margin:98px 0 32px}.pv-body .v3-guided-contact textarea{max-height:38dvh!important;min-height:82px!important;overflow:auto}.pv8-blog .pv8-head img.pv-logo8{width:74px!important}.pv8 .pv8-head{gap:12px}}
`;
 root.append(css);
 const logo=q('.pv-logo8');
 const hero=q('#observatorio');
 const mark=logo.cloneNode();mark.classList.add('pv-hero8');hero.append(mark);
 const lock=document.documentElement;
 const release=()=>lock.classList.remove('pv8-loading');
 listen(ctx.events,'revealed',release);ctx.dispose(()=>{release();lock.classList.remove('pv8-modal')});
 lock.classList.add('pv8-loading');
 ctx.later(release,24000);
 const protect=e=>{if(lock.classList.contains('pv8-loading')&&e.cancelable)e.preventDefault()};
 listen(window,'wheel',protect,{passive:false});listen(window,'touchmove',protect,{passive:false});
 listen(window,'keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))protect(e)});
 const form=q('.v3-guided-contact'),slot=q('slot[name="contacto-final"][hidden]'),help=q('#v3-situacion-ayuda'),original=help.textContent;
 function modal(label,cls){
  const d=document.createElement('dialog');d.className='pv8 '+cls;d.setAttribute('aria-label',label);
  d.innerHTML='<div class="pv8-head"><button type="button" class="pv8-close" aria-label="Cerrar">×</button></div><div class="pv8-in"></div>';
  const bar=d.firstChild;
  bar.prepend(logo.cloneNode());body.append(d);
  listen(bar.lastChild,'click',()=>d.close());
  listen(d,'close',()=>lock.classList.remove('pv8-modal'));
  return {d,bar,inner:d.lastChild,open(){d.showModal();lock.classList.add('pv8-modal');d.scrollTop=0}};
 }
 const popup=modal('Invitar a Marcelo Lasagna','pv8-contact');
 const anchor=document.createComment('Conversemos');form.before(anchor);
 const context=document.createElement('p');context.className='section-kicker';popup.inner.append(context);
 let prior;
 for(const link of root.querySelectorAll('[data-invite]'))listen(link,'click',e=>{
  e.preventDefault();e.stopPropagation();
  if(popup.d.open)return;
  const active=q('slot[name="contacto-final"]')||slot;
  prior=form.dataset.currentStep;
  const topic=link.dataset.invite==='general'?'Invitación a Marcelo Lasagna':'Conferencia «¿Por qué colapsan las organizaciones?»';
  form.dataset.invitation=topic;context.textContent=topic;
  help.textContent='Indica fecha, lugar o modalidad, audiencia y objetivo del encuentro.';
  popup.inner.append(form,active);ctx.step8(0,false);popup.open();
 });
 listen(popup.d,'close',()=>{
  const active=popup.inner.querySelector('slot');
  anchor.after(form);if(active)form.after(active);
  if(!form.querySelector('[type=submit]').disabled){delete form.dataset.invitation;help.textContent=original;ctx.step8(Number(prior)||0,false)}
 });
 const vv=window.visualViewport;
 let timer;
 function fit(){
  const el=root.activeElement;
  if(!el||!form.contains(el)||!el.matches('textarea,input,select')||innerWidth>1024)return;
  const r=el.getBoundingClientRect(),top=(vv?.offsetTop||0),bottom=top+(vv?.height||innerHeight);
  const box=el.closest('dialog'),upper=Math.max(top+12,box?box.firstChild.getBoundingClientRect().bottom+8:78);
  const lower=Math.min(bottom-18,box?box.getBoundingClientRect().bottom-10:Infinity);
  const shift=r.top<upper?r.top-upper:r.bottom>lower?Math.min(r.top-upper,r.bottom-lower):0;
  if(Math.abs(shift)>1)(box||window).scrollBy({top:shift,behavior:'instant'});
 }
 const adjust=()=>{clearTimeout(timer);timer=setTimeout(fit,90)};
 listen(form,'focusin',()=>{ctx.raf(fit);adjust();ctx.later(fit,420)});
 if(vv){listen(vv,'resize',adjust);listen(vv,'scroll',adjust)}
 listen(window,'resize',adjust);ctx.dispose(()=>clearTimeout(timer));
 blog8(ctx,modal);
}
function blog8(ctx,modal){
 const {root,listen,signal}=ctx;
 const {d,inner,bar,open}=modal('Actualidad de Protea','pv8-blog');
 const nav=document.createElement('nav');nav.setAttribute('aria-label','Contenidos de Protea');bar.lastChild.before(nav);
 const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
 let version=0,lastY=0,indexView;
 function safe(raw,media=false){
  if(!raw)return;
  try{const u=new URL(raw,location.origin);
   if(u.protocol==='https:'&&(u.origin===location.origin||media&&/(^|\.)(squarespace\.com|squarespace-cdn\.com|sqspcdn\.com)$/.test(u.hostname)))return u;
  }catch{}
 }
 async function read(path){
  const res=await fetch(path,{signal,cache:'no-cache'});if(!res.ok)throw Error('Blog');
  const t=document.createElement('template');t.innerHTML=await res.text();return t.content;
 }
 function image(src){
  const u=safe(src,true);if(!u)return;
  const i=new Image();i.alt='';i.loading='lazy';i.src=u.href;i.onerror=()=>i.remove();return i;
 }
 const urlOf=img=>img?.dataset.src||img?.dataset.image||img?.getAttribute('src');
 function original(href,text){const a=make('a',text,'pv8-more');a.href=href;return a}
 function listing(){
  version++;inner.replaceChildren(indexView);d.scrollTop=lastY;
 }
 async function article(a){
  const path=a.pathname;if(!path.startsWith('/blog/'))return;
  const id=++version;lastY=d.scrollTop;
  const view=make('article',null,'pv8-story'),back=make('button','← Actualidad','pv8-back'),source=original(path,'Abrir publicación original →');
  back.onclick=listing;
  const content=make('div','Cargando artículo…');
  view.append(back,make('h2',a.querySelector('h3').textContent),content,source);inner.replaceChildren(view);d.scrollTop=0;back.focus({preventScroll:true});
  try{
   const doc=await read(path);if(version!==id)return;
   const region=doc.querySelector('.BlogItem-body,.blog-item-content,article .sqs-layout,article');
   if(!region)throw Error();
   const frag=document.createDocumentFragment();
   function copy(src,dest){
    for(const child of src.childNodes){
     if(child.nodeType===3){dest.append(document.createTextNode(child.data));continue}
     if(child.nodeType!==1||child.matches('script,style,form,iframe,button,noscript,svg,nav,footer,header'))continue;
     const tag=child.localName;
     if(tag==='img'){const pic=image(urlOf(child));if(pic){pic.alt=child.alt;dest.append(pic)}continue}
     if(!child.matches('a,h2,h3,h4,p,em,i,b,strong,blockquote,li,ol,ul,br,hr,figcaption')){copy(child,dest);continue}
     const el=make(tag);
     if(tag==='a'){try{const u=new URL(child.getAttribute('href'),a.href);if(['https:','http:','mailto:'].includes(u.protocol))el.href=u.href}catch{}}
     copy(child,el);dest.append(el);
    }
   }
   copy(region,frag);if(!frag.textContent.trim())throw Error();content.replaceChildren(frag);
  }catch{content.textContent='El artículo completo está disponible en la publicación original.'}
 }
 function card(a){a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();article(a)};return a}
 async function archive(){
  const id=++version;lastY=0;indexView=make('div');
  const grid=make('div',null,'pv8-grid');
  indexView.append(make('p','05 · Actualidad','section-kicker'),make('h2','Ideas, encuentros y aprendizajes'),grid,original('/blog','Archivo completo →'));
  inner.replaceChildren(indexView);d.scrollTop=0;
  const seen=new Set();
  for(const a of root.querySelectorAll('.v41-current-categories a')){seen.add(a.pathname);grid.append(card(a.cloneNode(true)))}
  try{
   const doc=await read('/blog');if(id!==version)return;
   for(const a of doc.querySelectorAll('article a.BlogList-item-title,article h2 a')){
    const u=safe(a.getAttribute('href'));if(!u||!u.pathname.startsWith('/blog/')||seen.has(u.pathname))continue;
    seen.add(u.pathname);
    const row=a.closest('article'),link=original(u.pathname,''),pic=image(urlOf(row.querySelector('img')));
    if(pic)link.append(pic);
    link.append(make('time',row.querySelector('time')?.textContent),make('h3',a.textContent.trim()));grid.append(card(link));
   }
  }catch{}
 }
 for(const rail of root.querySelectorAll('.rail-item')){
  const a=make('a',rail.querySelector('small')?.textContent||rail.textContent);a.href=rail.getAttribute('href');
  if(a.hash==='#actualidad')a.setAttribute('aria-current','page');
  a.onclick=e=>{e.preventDefault();e.stopPropagation();if(a.hash==='#actualidad'){archive();return}d.close();ctx.raf(()=>rail.click())};nav.append(a);
 }
 listen(root.querySelector('#actualidad'),'click',e=>{
  const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||!a.pathname.startsWith('/blog'))return;
  e.preventDefault();open();archive();if(a.pathname.startsWith('/blog/'))article(a);
 });
}
