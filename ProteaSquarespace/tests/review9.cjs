// Offline Chrome fixture. No Squarespace requests.
const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
const version=process.argv[2]||'r9';
const dir='ProteaSquarespace/tests/evidence-41/'+version+'/',id='6b233cc20fc7fb66446dc970';
const html='<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:0}</style>'+fs.readFileSync('dist41/review-'+version+'.html','utf8')+
'<body id="collection-'+id+'"><div class="Site"><header class="Header">plantilla</header><main class="sqs-layout" id="page-'+id+'"><div class="sqs-row"><div class="sqs-block-form" id="block-yui_3_17_2_1_1797471675121_1704"><form onsubmit="event.preventDefault();this.dataset.sent=1"><input type="text" id="fname-field" required><input type="text" id="lname-field" required><input type="email" required><input type="text" id="subject" required><textarea required></textarea><button type="submit">nativo</button></form></div></div></main><footer class="Footer">footer</footer></div></body></html>';
(async()=>{
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'}),errors=[];
p.setDefaultTimeout(8000);
p.on('pageerror',e=>{errors.push(String(e));console.log(e.message.slice(0,120))});
p.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,140));errors.push(m.text().slice(0,140))}});
let articles=0;
await p.addInitScript(()=>{window.framesDrawn=0;const fn=CanvasRenderingContext2D.prototype.clearRect;CanvasRenderingContext2D.prototype.clearRect=function(...a){if(this.canvas.id==='protea-viva-canvas')window.framesDrawn++;return fn.apply(this,a)}});
let release;const gate=new Promise(r=>release=r);
await p.route('**/*',async r=>{
 const path=new URL(r.request().url()).pathname;
 if(path.startsWith('/s/')){if(path.includes('home'))await gate;return r.fulfill({path:'dist41/'+path.slice(3),contentType:'application/javascript'})}
 if(path==='/blog')return r.fulfill({contentType:'text/html',body:[1,2,3,4,5].map(n=>'<article class="BlogList-item"><a class="BlogList-item-title" href="/blog/'+n+'">Prueba '+n+'</a>'+(n===1?'':'<img data-src="/cover">')+'</article>').join('')});
 if(path==='/blog/1')articles++;if(path==='/blog/1')return r.fulfill({contentType:'text/html',body:'<meta property="og:image" content="/cover"><article><div class="BlogItem-body"><p>Texto</p><img data-src="/cover" data-image-dimensions="320x180"><p>Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura Lectura </p></div><p>EXTRA</p></article>'});
 if(path==='/cover')return r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"/>'});
 if(path.startsWith('/protea-'))return r.fulfill({contentType:'text/html',body:html});
 return r.abort();
});
await p.goto('https://fixture.invalid/protea-v41-migracion-review',{waitUntil:'commit'});
await p.locator('.Footer').waitFor({state:'attached'});
for(const sel of ['.Footer','.Header','.sqs-block-form'])assert.equal(await p.locator(sel).isVisible(),false);
await p.mouse.wheel(0,670);assert.equal(await p.evaluate(()=>scrollY),0);
release();
const q=s=>p.locator(s).first();
await q('.v3-guided-contact.is-enhanced').waitFor({state:'attached'});
await q('.v3-preloader__brand img').waitFor({state:'attached'});
assert.equal(await q('.section-rail').evaluate(el=>getComputedStyle(el).opacity),'0');
await p.screenshot({path:dir+'preload.jpg'});
await q('.v3-preloader').waitFor({state:'detached',timeout:23000});

const result={coldRailHidden:true,errors};
assert(await p.evaluate(()=>localStorage.getItem('pv41.review.r9.ready')));
await p.reload();
await q('.section-rail').waitFor({timeout:20000});
result.cards=await p.locator('.section-rail .rail-item').evaluateAll(cards=>cards.filter(c=>c.getAnimations().some(a=>a.effect.getTiming().duration===490)).length);
console.log(result.cards);assert.equal(result.cards,7);

result.warmMs=await p.evaluate(()=>performance.now()-performance.getEntriesByType('resource').find(e=>e.name.includes('home-r9')).responseEnd);
await p.screenshot({path:dir+'deck.jpg'});console.log(result);assert(await p.evaluate(()=>performance.getEntriesByName('pv9-fast').length===1));
await q('#actualidad').evaluate(el=>el.scrollIntoView({behavior:'instant'}));
await q('.v41-current-categories a[href="/blog/1"]').waitFor();
const frames=async()=>{const n=await p.evaluate(()=>framesDrawn);await p.waitForTimeout(500);return await p.evaluate(()=>framesDrawn)-n};
result.before=await frames();
for(const width of [1440,390]){
 await p.setViewportSize({width,height:820});
 const count=articles;
 await q('.v41-current-categories a[href="/blog/1"]').evaluate(e=>e.click());
 await q('.pv8-story img').waitFor();
 assert(await q('.pv8-story img').evaluate(e=>e.complete&&e.naturalWidth>0));
 assert(!(await q('.pv8-story').innerText()).includes('EXTRA'));
 await p.waitForTimeout(350);
 if(width===1440)result.paused=await frames();else assert.equal(count,articles);
 await p.screenshot({path:dir+width+'.jpg'});
 await q('.pv8-back').click();await q('.pv8-grid').waitFor();await p.keyboard.press('Escape');await q('.pv8-blog').waitFor({state:'hidden'});
 if(width===1440)result.resumed=await frames();
}
result.cachedReopen=true;console.log(result);
assert(result.before>0&&result.paused===0&&result.resumed>0&&!errors.length);
fs.writeFileSync(dir+'results.json',JSON.stringify(result,null,2));
}finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(-1100));process.exitCode=1});

