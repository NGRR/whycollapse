const fs=require('fs'),assert=require('assert'),crypto=require('crypto');
let s=fs.readFileSync('dist41/protea41-home-r8.js','utf8');
assert.equal(crypto.createHash('sha256').update(s).digest('hex'),'2d041e6c0a1784f5b0f6c7ce119ef4d541f1f5f40a33f05c004d77978e6a8426');
function sub(a,b){assert(s.includes(a),a);s=s.replace(a,()=>b)}
sub("const release=()=>lock.classList.remove('pv8-loading');",`const release=()=>{lock.classList.remove('pv8-loading');window.removeEventListener('wheel',protect);window.removeEventListener('touchmove',protect)};`);
sub('function startAnimation() {',`let reading=false;
  listen(events,'reader-open',()=>{reading=true;stopAnimation()});
  listen(events,'reader-close',()=>{reading=false;startAnimation()});
  function startAnimation() { if(reading)return;`);
sub('function startRendering() {',`let reading=false;
  listen(events,'reader-open',()=>{reading=true;if(animationFrame)cancelRaf(animationFrame);animationFrame=0});
  listen(events,'reader-close',()=>{reading=false;startRendering()});
  function startRendering() { if(reading)return;`);
sub('let version=0,lastY=0,indexView;',`let version=0,lastY=0,indexView;
 listen(d,'close',()=>{if(!d.open){version++;ctx.events.dispatchEvent(new Event('reader-close'))}});
 const cache=new Map();
 function read(path){
  if(path==='/blog')return request(path);
  const hit=cache.get(path);
  if(hit&&hit.until>Date.now())return hit.promise;
  const promise=request(path).catch(e=>{cache.delete(path);throw e});
  cache.set(path,{promise,until:Date.now()+180000});
  if(cache.size>4)cache.delete(cache.keys().next().value);
  return promise;
 }`);
sub('async function read(path)','async function request(path)');
sub("open();archive();if(a.pathname.startsWith('/blog/'))article(a);","open();ctx.events.dispatchEvent(new Event('reader-open'));indexView=null;if(a.pathname.startsWith('/blog/'))article(a);else archive();");
sub('version++;inner.replaceChildren(indexView)','if(!indexView)return archive();version++;inner.replaceChildren(indexView)');
sub("article .sqs-layout,article')","article .sqs-layout')||doc.querySelector('article')");
sub('pic.alt=child.alt;dest.append(pic)',`pic.alt=child.alt;pic.loading='eager';pic.decoding='async';
      const [w,h]=(child.dataset.imageDimensions||'').split('x').map(Number);
      if(w&&h){pic.width=w;pic.height=h}
      else if(child.width&&child.height){pic.width=child.width;pic.height=child.height}
      dest.append(pic)`);
sub("if(!frag.textContent.trim())throw Error();content.replaceChildren(frag);",`if(!frag.textContent.trim())throw Error();
   const pictures=[...frag.querySelectorAll('img')];
   if(pictures.length)await Promise.race([Promise.allSettled(pictures.map(i=>i.decode())),new Promise(resolve=>ctx.later(resolve,2200))]);
   if(id!==version)return;
   for(const i of pictures)if(!i.complete&&!i.width)i.style.aspectRatio='16 / 9';
   content.replaceChildren(frag);`);
sub('.pv8-blog .pv8-story img{max-width:100%', '.pv-body dialog.pv8-blog{scroll-behavior:auto!important;overscroll-behavior:contain;overflow-anchor:auto}.pv8-blog .pv8-story img{display:block;object-fit:contain;width:100%;max-width:100%');
sub('root.append(html);',`const curtain=document.createElement('style');
    curtain.textContent='.pv-body :is(.section-rail,.v4-mobile-header,.rail-item){opacity:0!important;visibility:hidden!important;animation:none!important;transition:none!important;pointer-events:none!important}';
    root.append(curtain,html);
    ctx.listen(ctx.events,'revealed',()=>{
      curtain.remove();
      const rail=root.querySelector('.section-rail');
      if(!rail?.offsetWidth||!rail.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      const cards=[...rail.querySelectorAll('.rail-item')],h=rail.getBoundingClientRect().top;
      const timing={duration:490,easing:'cubic-bezier(.21,.78,.24,1)',fill:'backwards'};
      const offsets=cards.map(card=>Math.max(0,card.getBoundingClientRect().top-h));
      rail.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],{duration:830,easing:'cubic-bezier(.45,0,.18,1)'});
      cards.forEach((card,i)=>card.animate([
        {translate:'0 -'+(offsets[i]+26)+'px',opacity:0,zIndex:20-i},
        {translate:'0 0',opacity:1,zIndex:20-i}
      ],{...timing,delay:i*63}));
    },{once:true});
    ctx.later(()=>curtain.remove(),25000);`);
sub('async function run() {\n    buildVisuals();',`async function run() {
    const key='pv41.review.r9.ready';
    let warm=false;
    try{const age=Date.now()-Number(localStorage.getItem(key));warm=age>=0&&age<604800000}catch{}
    if(warm){
      host.style.setProperty('opacity','0','important');
      later(()=>host.style.removeProperty('opacity'),3500);
    }
    buildVisuals();`);
sub("if (outcome === 'timeout') {\n      host.classList",`if(outcome!=='timeout'&&!report.failedTasks){
      try{localStorage.setItem(key,String(Date.now()))}catch{}
      if(warm&&report.loadDurationMs<3500){performance.mark('pv9-fast');cleanup();return}
    }
    host.style.removeProperty('opacity');
    if (outcome === 'timeout') {
      host.classList`);
const head=fs.readFileSync('ProteaSquarespace/deploy/review-r8space.html','utf8').replace('home-r8','home-r9');
assert(head.includes('home-r9'));
fs.writeFileSync('dist41/protea41-home-r9.js',s);
for(const folder of ['dist41','ProteaSquarespace/deploy'])fs.writeFileSync(folder+'/review-r9.html',head);
console.log(crypto.createHash('sha256').update(s).digest('hex'));


