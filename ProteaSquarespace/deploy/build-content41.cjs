// Node 22+, from repository root. stage/ holds the same fonts and license inputs as R3 plus uikit-icons.min.js.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const base=process.env.PV_BASE||'ProteaSquarespace', ref='protea_vivo/v4.1/',out=process.argv[2]||'dist41';
fs.mkdirSync(out,{recursive:true});
const read=p=>fs.readFileSync(p,'utf8').replace(/\r/g,''),get=p=>read(base+'/'+p);
const save=(name,val)=>{const bytes=Buffer.from(val);assert(bytes.length<20000000);fs.writeFileSync(out+'/'+name,val);console.log(name,bytes.length,crypto.createHash('sha256').update(bytes).digest('hex'))};
const data=p=>'data:image/'+p.split('.').pop().replace('jpg','jpeg')+';base64,'+fs.readFileSync(fs.existsSync(p)?p:'stage/ref/'+p).toString('base64');
const doc=read(ref+'index.html'), code=read(ref+'v4.js');
const pictures={},layers={};
for(const [p,sha] of Object.entries(JSON.parse(get('src/manifest.json')).blobs)){
 if(!/\.(png|webp)$/.test(p))continue;
 const raw=fs.readFileSync(p);assert.equal(crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex'),sha);
 layers[p.slice(ref.length)]=data(p);
}
const icons=read('stage/uikit-icons.min.js');
let content=doc.slice(doc.indexOf('<section',doc.indexOf('id="protea-viva-canvas"')),doc.indexOf('</main>'))
.replace(/<div class="v4-info-grid v41-current-categories">[\s\S]*?<\/div>/,'<div class="v4-info-grid v41-current-categories"></div><a class="uk-button uk-button-primary protea-button-primary" href="/blog">Ver todos los artículos</a>')
.replace(/<noscript>[\s\S]*?<\/noscript>/g,'')
.replace(/<a class="[^"]*contact-fallback-submit[^"]*"[^>]*>.*?<\/a>/,'')
.replace('Comprueba tus datos y abre tu aplicación de correo con la solicitud preparada.','Comprueba tus datos antes de enviar la solicitud.')
.replace('Abrir correo','Enviar solicitud').replace('for="v3-nombre">Nombre<','for="v3-nombre">Nombre y apellido<')
.replace('</form>','</form><slot name="contacto-final" hidden></slot>')
.replace(/<img src="([^"]+)"/g,(_,src)=>{
 if(src.includes('drive.google.com')){
   const name=src.includes('1rb5')?'marcelo':'madis';
   src='assets/img/client/'+name+'-drive.png';
   pictures[src]='data:image/png;base64,'+read('stage/'+name+'.b64').trim();
 }else{assert(src.startsWith('assets/img/'));pictures[src]=data(ref+src);}return '<img data-pv-src="'+src+'"';
}).replace(/(<span [^>]*uk-icon="([^"]+)"[^>]*>)<\/span>/g,(_,tag,s)=>{
 const id=s.replace('icon: ','').split(';')[0],svg=icons.split((id==='pencil'?id:'"'+id+'"')+":'")[1].split("'")[0];
 return tag+svg.replaceAll('#000','currentColor').replace(/(width|height)="20"/g,'$1="'+(20*Number(s.split('ratio: ')[1]||1))+'"')+'</span>';
});
assert(content.includes('id="colapso"')&&content.includes('v4-footer')&&Object.keys(pictures).length>=80);
const structure=get('src/js/structure.js');
const markup=structure.slice(structure.indexOf(String.fromCharCode(96))+1,structure.indexOf('<section',structure.indexOf('id="protea-viva-canvas"')))+content+structure.slice(structure.indexOf('</main>'),structure.indexOf(String.fromCharCode(96)+';'));
let js='const markup='+JSON.stringify(markup)+';\n'+structure.slice(structure.indexOf('export const config'))+'\n'+['hero','loader','navigation','viva'].map(n=>get('src/js/'+n+'.js')).join('\n');
js=js.replace('img.src = ASSET_BASE + file;', 'img.src=layers[ASSET_BASE+file];').replace('image.src = path;', 'image.src=layers[path];').replace('image.src = url;', 'image.src=layers[url];');
let interactive=code.slice(code.indexOf('const teamRail ='),code.indexOf("const subject = 'Consulta a Protea'"));
assert(interactive.includes('const proteaForm'));
interactive=interactive.replace('if (invalidStep !== -1) {','if (invalidStep !== -1) {event.stopImmediatePropagation();')
.replaceAll('document.querySelector','root.querySelector').replaceAll('requestAnimationFrame(','ctx.raf(').replaceAll('window.setTimeout(','ctx.later(').replace('revealTargets.forEach((target) => revealObserver.observe(target));','revealTargets.forEach((target) => revealObserver.observe(target));ctx.dispose(()=>revealObserver.disconnect());');
js+='\nfunction guided41(ctx){const root=ctx.root,reduceMotion=ctx.reduced,isMobile=()=>matchMedia("(max-width:959px)").matches;\n'+interactive+'\n});proteaForm.classList.add("is-enhanced");showStep(0,false);}}\n'+read('ProteaSquarespace/src/js/editorial41.js')+'\n'+read('ProteaSquarespace/src/js/posts41.js');
let bridge=get('integrations/brine.js');bridge=bridge.slice(bridge.indexOf('function lifecycle'),bridge.indexOf('function sheet'))+String.raw`
function sheet(ctx){const el=document.createElement('style');el.textContent=styles;ctx.root.append(el)}
function typography(ctx){for(const [name,data] of Object.entries(fonts)){
 const face=new FontFace('PV41'+name,'url(data:font/ttf;base64,'+data+')',{weight:'100 900',display:'swap'});
 document.fonts.add(face);ctx.dispose(()=>document.fonts.delete(face));
}}
`+bridge.slice(bridge.indexOf('function menu'));
bridge=bridge.replace("sheet(ctx,ui),sheet(ctx,local('v41')),sheet(ctx,local('bridge'))","sheet(ctx)").replace('blog(ctx).catch','guided41(ctx);editorial(ctx,host);posts(ctx).catch').replace('    viva(ctx);','    viva(ctx);document.documentElement.classList.remove("pv41-start");').replace('    node.dataset.proteaError','    document.documentElement.classList.remove("pv41-start");node.dataset.proteaError').replace('margin:0!important;padding:0!important}', 'margin:0!important;padding:0!important;overflow-x:clip!important}');
bridge=bridge.replace('project(ctx,node,host);', `for(const section of root.querySelectorAll('.story-section:not(.hero-section),.v3-stage')){
      const copy=section.querySelector('.lead-copy,.v3-stage-copy p');
      if(copy&&section.id&&!copy.querySelector('slot')){
        const slot=document.createElement('slot');slot.name=section.id;
        copy.before(slot);slot.append(copy);
      }
    }
    project(ctx,node,host);`);
const styles=[read('stage/ui.css'),get('src/css/v41.css'),get('src/css/bridge.css').replace(/^.*consolidation-footer.*$/m,''),read('ProteaSquarespace/src/css/editorial41.css')].join('\n').replace(/url\("[^"]*vertebra.png"\)/g,'var(--pv-vertebra,none)');
const fonts=Object.fromEntries(['Roboto','Montserrat'].map(n=>[n,fs.readFileSync('stage/'+n.toLowerCase()+'.ttf').toString('base64')]));
const license='/*! '+['uikit','roboto','montserrat'].map(n=>read('stage/'+n+'.txt')).join('\n')+' */\n';
const bundle=license+'(()=>{"use strict";if(location.pathname.replace(/\\/$/,"")!=="/protea-v41-migracion-review")return;const base="",styles='+JSON.stringify(styles)+',fonts='+JSON.stringify(fonts)+',layers='+JSON.stringify(layers)+';\n'+(js+'\n'+bridge).replaceAll('export ','')+'\n})();';
assert(!bundle.includes('github.io')&&!bundle.includes('cdn.jsdelivr.net'));new Function(bundle);
save('protea41-home-r4.js',bundle);
pictures.vertebra=data(ref+'assets/img/protea/vertebra.png');
for(const part of ['editorial','equipo']){
 const pack=Object.fromEntries(Object.entries(pictures).filter(([p])=>(part==='equipo')===/client\/(adriana|estefania|madis|marcelo-drive|jimena|constanza)/.test(p)));
 save('protea41-'+part+'-r4.js','if(document.currentScript?.id==="pv41-'+part+'"){document.currentScript.pictures='+JSON.stringify(pack)+';document.dispatchEvent(new Event("pv41:photos"))}');
}
save('review-r4.html',read('ProteaSquarespace/deploy/review-head.html'));

