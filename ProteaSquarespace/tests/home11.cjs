// Offline Chrome fixture. No Squarespace requests.
const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
const version=process.argv[2]||'r11';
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
 if(r.request().isNavigationRequest())return r.fulfill({contentType:'text/html',body:html});
 return r.abort();
});

release();
for(const path of ['/','/protea-v41-migracion-review','/otra']){
 await p.goto('https://fixture.invalid'+path);
 if(path==='/otra'){assert.equal(await p.locator('[data-protea-host]').count(),0);console.log(path,'isolated');continue}
 await p.locator('.pv10-feed a').first().waitFor({timeout:26000});
 await p.locator('.section-rail').waitFor({timeout:26000});
 assert.equal(await p.locator('.rail-item').count(),7);
 assert.equal(await p.locator('.v3-guided-contact.is-enhanced').count(),1);
 assert.equal(await p.locator('#protea-canvas,#protea-viva-canvas').count(),2);
 await p.locator('.rail-item[href="#actualidad"]').click();
 assert.equal(new URL(p.url()).pathname,path);
 await p.locator('.pv10-return').click();
 console.log(path,'OK',errors);
}
assert(!errors.length);
}finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(-1100));process.exitCode=1});

