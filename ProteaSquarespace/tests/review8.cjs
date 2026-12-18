// Offline Chrome fixture. No Squarespace requests.
const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
const version=process.argv[2]||'r8';
const dir='ProteaSquarespace/tests/evidence-41/'+version+'/',id='6b233cc20fc7fb66446dc970';
const html='<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:0}</style>'+fs.readFileSync('dist41/review-'+version+'.html','utf8')+
'<body id="collection-'+id+'"><div class="Site"><header class="Header">plantilla</header><main class="sqs-layout" id="page-'+id+'"><div class="sqs-row"><div class="sqs-block-form" id="block-yui_3_17_2_1_1797471675121_1704"><form onsubmit="event.preventDefault();this.dataset.sent=1"><input type="text" id="fname-field" required><input type="text" id="lname-field" required><input type="email" required><input type="text" id="subject" required><textarea required></textarea><button type="submit">nativo</button></form></div></div></main><footer class="Footer">footer</footer></div></body></html>';
(async()=>{
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'}),errors=[];
p.setDefaultTimeout(8000);
p.on('pageerror',e=>{errors.push(String(e));console.log(e.message.slice(0,120))});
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
const report={chrome:browser.version(),fixture:true,earlyHidden:true,errors,views:[]};
for(const width of [1440,390,844,768]){
 await p.setViewportSize({width,height:width===844?390:900});
 await q('#contacto-final').evaluate(e=>e.scrollIntoView({behavior:'instant'}));
 const v=await q('.pv-body').evaluate(b=>{
 const els=[...b.querySelectorAll('*')],ids=els.map(e=>e.id).filter(Boolean),green=new Set();
 for(const el of els){if(!el.offsetWidth)continue;const st=getComputedStyle(el);for(const c of [st.color,st.backgroundColor,st.borderTopColor]){const [r,g,bl]=c.match(/\d+/g)?.map(Number)||[];if(g>bl+20&&g>r+20)green.add(c)}}
 return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,green:[...green],duplicates:ids.filter((x,i)=>ids.indexOf(x)!==i),missing:els.filter(e=>e.hash?.length>1&&e.getAttribute('href').startsWith('#')&&!ids.includes(e.hash.slice(1))).map(e=>e.hash),logos:b.querySelectorAll('.v41-client-logo-card img[src]').length,team:b.querySelectorAll('.v4-profile').length,footer:b.querySelector('footer').offsetHeight,buttons:getComputedStyle(b.querySelector('[data-contact-next]')).backgroundColor};
 });
 const cut=await q('#protea-viva-canvas').evaluate(el=>{const b=el.getBoundingClientRect();return [b.top,b.bottom-innerHeight]});v.bleed=cut;console.log(v);assert(Math.abs(cut[0]+10)<1&&Math.abs(cut[1]-10)<1);report.views.push(v);
 if(width===390||width===1440)await p.screenshot({path:dir+'form-'+width+'.jpg'});
}
await p.setViewportSize({width:1440,height:900});
for(const [name,selector] of Object.entries({equipo:'.v4-profile',conferencias:'.v41-marcelo-talk',experiencia:'.v41-client-tabs'})){
 await q(selector).evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}));
 if(name!=='experiencia')await p.locator(selector+' img').first().evaluate(img=>img.decode());
 await p.screenshot({path:dir+name+'.jpg'});
}
report.decoded=await p.locator('[data-pv-src]').evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>{i.loading='eager';return i.decode()}));return imgs.length});
assert(report.decoded>=80);
await q('.v41-client-tabs li:nth-child(2) a').click();assert(await q('[data-category="universidades"]').isVisible());
await q('.v41-reference-controls [uk-slideshow-item="next"]').click();assert(await q('.v41-reference-slides li:nth-child(2)').isVisible());
assert.equal(await p.locator('#conferencias a[href="/marcelo/"]').count(),3);
assert.equal(await p.locator('.v41-client-tabs strong,.v41-client-slide-meta span:nth-child(2)').count(),0);
await q('#actualidad a[href="/blog"]').click();await q('.pv8-blog[open]').waitFor();
assert.equal(await p.locator('.pv8-blog nav a').count(),7);
await p.screenshot({path:dir+'blog.jpg'});
await p.keyboard.press('Escape');
await p.setViewportSize({width:390,height:844});
await q('.pv8-blog').waitFor({state:'hidden'});await q('#v3-situacion').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await q('.v3-textarea-cta').click();await p.setViewportSize({width:390,height:430});
await p.waitForFunction(()=>{const r=document.querySelector('[data-protea-host]').shadowRoot.querySelector('#v3-situacion').getBoundingClientRect();return r.top>=65&&r.bottom<innerHeight});
await p.screenshot({path:dir+'keyboard.jpg'});report.keyboardResize=true;
await p.setViewportSize({width:1440,height:900});
await q('[data-invite=insignia]').click();
assert.match(await q('.pv8-contact[open]').innerText(),/colapsan/i);await p.keyboard.press('Escape');
await q('[data-invite=general]').click();
assert.match(await q('.pv8-contact[open]').innerText(),/Marcelo/i);
await q('.v3-guided-contact').evaluate(e=>e.scrollIntoView({behavior:'instant'}));await p.screenshot({path:dir+'buttons.jpg'});
await q('[data-contact-next]').click();assert(await q('#v3-situacion').isVisible());
assert.equal(await q('#fname-field').isVisible(),false);assert.equal(await p.locator('slot[name=contacto-final]').count(),1);await q('#v3-situacion').fill('Prueba local');await q('.v3-signal-options span').click();await q('[data-contact-next]').click();
await q('#v3-organizacion').fill('Simulación');await q('[data-contact-step="1"] [data-contact-next]').click();
await q('#v3-nombre').fill('Prueba Local');await q('#v3-correo').fill('qa@example.invalid');await q('[name=privacidad]').check();
await q('[data-contact-step="2"] [data-contact-next]').click();
console.log(await q('.v3-guided-contact').innerText());assert.equal(await q('[data-contact-review=organizacion]').innerText(),'Simulación');
await q('.v3-guided-contact [type=submit]').click();
await q('form[data-sent]').waitFor({state:'attached'});
assert.match(await q('.sqs-block-form textarea').inputValue(),/Detectamos tarde/);
assert.match(await q('#subject').inputValue(),/Marcelo/);report.simulatedSubmit=true;
assert.equal(await q('#fname-field').isVisible(),false);
await q('.sqs-block-form').evaluate(el=>{el.querySelector('form').className='react-form-contents react-form-contents--submitted';el.insertAdjacentHTML('afterbegin','<div class="form-submission-text">Simulación local completada</div>')});
await q('.v3-guided-contact').waitFor({state:'hidden'});
assert.equal(await q('.form-submission-text').isVisible(),true);
await p.keyboard.press('Escape');await q('.v4-footer').evaluate(e=>e.scrollIntoView({behavior:'instant'}));await p.screenshot({path:dir+'footer.jpg'});
fs.writeFileSync(dir+'results.json',JSON.stringify(report,null,2));
assert(!errors.length);for(const v of report.views)assert(v.width===v.scrollWidth&&!v.duplicates.length&&!v.missing.length&&v.logos===71&&v.team===6&&v.footer>100&&!v.green.length);
}finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(-1100));process.exitCode=1});
