const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const base='dist41/',read=p=>fs.readFileSync(p,'utf8').replace(/\r/g,'');
let js=read(base+'protea41-home-r6.js');
const original=js.split('const markup=')[1].split(';\n')[0];
let html=JSON.parse(original);
const link=label=>'<a class="v4-text-link" href="/marcelo/">'+label+'</a>';
html=html.replace('A partir de su libro,','A partir de '+link('su libro')+',')
 .replace('autor de ¿Por qué colapsan las organizaciones?', 'autor de '+link('¿Por qué colapsan las organizaciones?'))
 .replace('Consultar esta conferencia →</a>','Consultar esta conferencia →</a> &nbsp; '+link('Ver el libro →'))
 .replace(/(<ul class="uk-subnav v41-client-tabs[\s\S]*?<\/ul>)/,s=>s.replace(/<strong>\d+<\/strong>/g,''))
 .replace(/<span>\d+ organizaciones · \d+ grupos?<\/span>/g,'')
 .replace(/href="#contacto-final">(Invita a Marcelo|Consultar esta conferencia)/g,(_,label)=>'href="#contacto-final" data-invite="'+(label.startsWith('Invita')?'general':'insignia')+'">'+label);
assert.equal((html.match(/data-invite=/g)||[]).length,3);
assert.equal((html.match(/href="\/marcelo\/"/g)||[]).length,3);
js=js.replace('const markup='+original,()=> 'const markup='+JSON.stringify(html));
function invitations(root,proteaForm,showStep){
 const input=proteaForm.elements.situacion,help=root.querySelector('#v3-situacion-ayuda'),initial=help.textContent;
 const topics={general:'Invitación a Marcelo Lasagna',insignia:'Conferencia «¿Por qué colapsan las organizaciones?»'};
 const context=document.createElement('p');
 context.className='section-kicker';context.hidden=true;
 proteaForm.prepend(context);
 for(const a of root.querySelectorAll('a[href="#contacto-final"]')){
  a.addEventListener('click',()=>{
   if(proteaForm.hidden||proteaForm.querySelector('[type=submit]').disabled)return;
   const topic=topics[a.dataset.invite]||'';
   context.hidden=!topic;context.textContent=topic;
   proteaForm.dataset.invitation=topic;
   help.textContent=topic?'Cuéntanos la fecha, el lugar o modalidad, la audiencia y el objetivo del encuentro.':initial;
   if(topic)showStep(0,false);
  });
 }
}
js=js.replace('proteaForm.classList.add("is-enhanced");showStep(0,false);',()=> 'proteaForm.classList.add("is-enhanced");showStep(0,false);('+invitations.toString()+')(root,proteaForm,showStep);')
 .replace("subject:'Consulta a Protea · '+","subject:(guided.dataset.invitation||'Consulta a Protea')+' · '+")
 .replace('const heightRatio = state.mobile ? CONFIG.heightMobile : CONFIG.heightDesktop;','const heightRatio = 1;')
 .replace('const cyRatio = state.mobile ? CONFIG.centerYMobile : CONFIG.centerYDesktop;','const cyRatio = .5;')
 .replace('w: h * 0.54,','w: h * 0.61,')
 .replace('root.append(html);',`root.append(html);
    const cuts=document.createElement('style');
    cuts.textContent='.protea-viva-background{top:-10px!important;bottom:auto!important;height:calc(100vh + 20px)!important;height:calc(100dvh + 20px)!important;min-height:0!important}#actualidad .v41-current-categories{grid-template-columns:repeat(2,minmax(0,1fr))!important}#actualidad .v41-current-categories a{opacity:1!important;visibility:visible!important;min-width:0}#actualidad .pv-cover{width:100%;aspect-ratio:16/9;object-fit:cover}@media(max-width:639px){#actualidad .v41-current-categories{grid-template-columns:1fr!important}}#conferencias p a[href="/marcelo/"]{font:inherit;color:inherit;text-decoration:underline;text-underline-offset:.18em}';
    root.append(cuts);`);
const posts=read('ProteaSquarespace/src/js/posts41.js').trim();
js=js.slice(0,js.indexOf('async function posts('))+posts+'\n\n'+js.slice(js.indexOf('function lifecycle()'));
assert(js.includes('subject:(guided.dataset.invitation'));
assert(js.includes('const cuts='));
new Function(js);
fs.writeFileSync(base+'protea41-home-r7.js',js);
const head=read('ProteaSquarespace/deploy/review-contact41.html').replace('home-r6','home-r7');
for(const p of [base,'ProteaSquarespace/deploy/'])fs.writeFileSync(p+'review-r7.html',head);
console.log(Buffer.byteLength(js),crypto.createHash('sha256').update(js).digest('hex'));
