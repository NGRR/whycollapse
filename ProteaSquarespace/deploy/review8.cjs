const fs=require('fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').replace(/\r/g,'');
let js=read('dist41/protea41-home-r7.js');
const logo='<img alt="Protea · Becoming Adaptive" class="pv-logo8" src="data:image/svg+xml;base64,'+fs.readFileSync('ProteaSquarespace/deploy/protea8.svg').toString('base64')+'">';
const old=js.split('const markup=')[1].split(';\n')[0];
const html=JSON.parse(old).replaceAll('<span class="brand-mark">protea</span><span class="brand-claim">BECOMING ADAPTIVE</span>',logo)
.replace('alt="Marcelo Lasagna durante una conferencia" width="2048" height="1536"','alt="Marcelo Lasagna durante una presentación en Casa del Libro" width="2048" height="1152"');
js=js.replace('const markup='+old,()=> 'const markup='+JSON.stringify(html))
.replace('<span class="brand-mark">protea</span>',logo)
.replace(/("assets\/img\/client\/marcelo-conferencia-v41.png":"data:image\/webp;base64,)[^"]+/,(_,k)=>k+fs.readFileSync('stage/r8/DC307808.webp').toString('base64'));
const start=js.indexOf('(function invitations('),end=js.indexOf('})(root,proteaForm,showStep);',start);
assert(start>0&&end>start);
js=js.slice(0,start)+'ctx.step8=showStep;'+js.slice(end+'})(root,proteaForm,showStep);'.length);
js=js.slice(0,js.indexOf('const positionMobileStep ='))+`const positionMobileStep=(step,field)=>{
 if(!field)return;
 if(isMobile()&&field.matches('input,textarea')){field.focus({preventScroll:true});return}
 ctx.raf(()=>field.focus());
};
`+js.slice(js.indexOf('const showStep =',js.indexOf('const positionMobileStep =')));
js=js.replace('function lifecycle()',()=>read('ProteaSquarespace/src/js/review8.js')+'\nfunction lifecycle()')
.replace('    loader(ctx);','    setupReview8(ctx);loader(ctx);');
assert(js.includes('setupReview8(ctx);loader(ctx)'));assert.equal(js.split('data:image/svg+xml;base64,'+fs.readFileSync('ProteaSquarespace/deploy/protea8.svg').toString('base64')).length,5);
new Function(js);
const head=read('ProteaSquarespace/deploy/review-r7.html').replace('home-r7','home-r8').replace('<style>','<style>\nhtml:is(.pv41-start,.pv8-loading,.pv8-modal),html:is(.pv41-start,.pv8-loading,.pv8-modal) body#collection-6b233cc20fc7fb66446dc970{overflow:hidden!important;overscroll-behavior:none!important;scroll-behavior:auto!important}\nhtml:is(.pv41-start,.pv8-loading) body#collection-6b233cc20fc7fb66446dc970{touch-action:none!important}');
fs.writeFileSync('dist41/protea41-home-r8.js',js);
for(const p of ['dist41/','ProteaSquarespace/deploy/'])fs.writeFileSync(p+'review-r8.html',head);
console.log(Buffer.byteLength(js),require('crypto').createHash('sha256').update(js).digest('hex'));
