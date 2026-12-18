// Offline Chrome fixture. No Squarespace requests.
const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
const version=process.argv[2]||'r8space';
const dir='ProteaSquarespace/tests/evidence-41/'+version+'/',id='6b233cc20fc7fb66446dc970';
const html='<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:0}</style>'+fs.readFileSync('dist41/review-'+version+'.html','utf8')+
'<body id="collection-'+id+'"><div class="Site"><header class="Header">plantilla</header><main class="sqs-layout" id="page-'+id+'"><div class="sqs-row"><div class="sqs-block-form" id="block-yui_3_17_2_1_1797471675121_1704"><form onsubmit="event.preventDefault();this.dataset.sent=1"><input type="text" id="fname-field" required><input type="text" id="lname-field" required><input type="email" required><input type="text" id="subject" required><textarea required></textarea><button type="submit">nativo</button></form></div></div></main><footer class="Footer">footer</footer></div></body></html>';
(async()=>{
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'}),errors=[];
p.setDefaultTimeout(8000);
p.on('pageerror',e=>{errors.push(String(e));console.log(e.stack.slice(0,120))});
p.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,140));errors.push(m.text().slice(0,140))}});
let release;const gate=new Promise(r=>release=r);
await p.route('**/*',async r=>{
 const path=new URL(r.request().url()).pathname;
 if(path.startsWith('/s/')){if(path.includes('home'))await gate;return r.fulfill({path:'dist41/'+path.slice(3),contentType:'application/javascript'})}
 if(path==='/blog')return r.fulfill({contentType:'text/html',body:[1,2,3,4,5].map(n=>'<article class="BlogList-item"><a class="BlogList-item-title" href="/blog/'+n+'">Prueba '+n+'</a>'+(n===1?'':'<img data-src="/cover">')+'</article>').join('')});
 if(path==='/blog/1')return r.fulfill({contentType:'text/html',body:'<meta property="og:image" content="/cover">'});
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
await p.screenshot({path:dir+'preload.jpg'});
await q('.v3-preloader').waitFor({state:'detached',timeout:23000});
assert.equal(await p.locator('.pv-cover').count(),4);
await p.screenshot({path:dir+'hero.jpg'});
assert(!await p.evaluate(()=>document.documentElement.classList.contains('pv8-loading')));
const rows=[];
for(const [width,height] of [[1440,900],[1366,768],[1280,600],[1024,768],[960,540],[959,540],[844,390],[768,1024],[390,844],[375,667],[320,568]]){
 await p.setViewportSize({width,height});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const result=await p.evaluate(()=>{
 const root=document.querySelector('[data-protea-host]').shadowRoot,box=s=>root.querySelector(s).getBoundingClientRect();
 const logos=['.pv-hero8','.v4-mobile-header img'].map(box).filter(r=>r.width);
 const copy=box('.hero-copy-panel .eyebrow'),title=box('.hero-title'),button=box('.hero-copy-panel a');
 return [innerWidth,logos.length,Math.round(Math.min(copy.top,title.top)-Math.max(...logos.map(r=>r.bottom))),Math.round(copy.top),Math.round(button.bottom),innerHeight,Math.round(box('#observatorio').height)];
 });
 const gaps=await p.evaluate(()=>{
 const r=document.querySelector('[data-protea-host]').shadowRoot;
 const inline=[...r.querySelectorAll('p a.v4-text-link')].map(e=>{const c=getComputedStyle(e);return c.display==='inline'&&c.marginTop==='0px'&&c.paddingBottom==='0px'&&c.borderBottomWidth==='0px'&&c.lineHeight===getComputedStyle(e.parentNode).lineHeight});
 const distances=[...r.querySelectorAll('.pv-actions')].map(g=>{const [a,b]=Array.from(g.children,e=>e.getBoundingClientRect());return Math.round(Math.max(b.left-a.right,b.top-a.bottom))});
 return {inline,distances};
 });
 result.push(gaps);assert.equal(gaps.inline.length,2);assert(gaps.inline.every(Boolean));assert.equal(gaps.distances.length,2);assert(gaps.distances.every(n=>n>=16));
rows.push(result);
 if([390,1366,844].includes(width))await p.screenshot({path:dir+'hero-'+width+'.jpg'});
}
console.log(JSON.stringify(rows));fs.writeFileSync(dir+'hero-check.json',JSON.stringify(rows));assert(rows.every(v=>v[1]===1&&v[2]>=16));
}finally{await browser.close()}})().catch(e=>{console.error(e.stack);process.exitCode=1});
