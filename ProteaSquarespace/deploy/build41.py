"""Build for Squarespace file hosting from repo root. QA fonts and UIkit inputs per manifest, plus their upstream licenses."""
import base64,json,re,hashlib,sys
from pathlib import Path
d=Path('ProteaSquarespace')
dest=Path(sys.argv[1])
dest.mkdir(parents=True,exist_ok=True)
manifest=json.loads((d/'src/manifest.json').read_text())['blobs']
def encode(path):
 b=Path(path).read_bytes()
 if path in manifest:
  assert hashlib.sha1(b'blob %d\0'%len(b)+b).hexdigest()==manifest[path],path
 return base64.b64encode(b).decode()
def save(name,code):
 p=dest/('protea41-'+name+'.js')
 p.write_text(code)
 assert p.stat().st_size<20000000
 print(p.name,p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest())
images={p.split('v4.1/')[1]:'data:image/'+p.split('.')[-1]+';base64,'+encode(p) for p in manifest if p.endswith(('.png','.webp'))}
assert len(images)==12
js='\n'.join((d/f'src/js/{n}.js').read_text() for n in ['structure','hero','loader','navigation','viva','blog'])
js=js.replace('img.src = ASSET_BASE + file;', 'media.then(m=>{img.src=m[ASSET_BASE+file]});').replace('image.src = path;', 'media.then(m=>{image.src=m[path]});').replace('image.src = url;', 'media.then(m=>{image.src=m[url]});')
bridge=(d/'integrations/brine.js').read_text()
bridge=bridge[bridge.index('function lifecycle'):]
bridge=bridge[:bridge.index('function sheet')]+"""
function sheet(ctx, source) {
 const node = document.createElement('style');
 node.textContent=source;
 ctx.root.append(node);
}
function typography(ctx) {
 for (const [family,data] of Object.entries(fontFiles)) {
   const face=new FontFace('PV41'+family,'url(data:font/ttf;base64,'+data+')',{weight:'100 900',display:'swap'});
   document.fonts.add(face);
   ctx.dispose(()=>document.fonts.delete(face));
 }
}
"""+bridge[bridge.index('function menu'):]
bridge=bridge.replace('sheet(ctx,ui),sheet(ctx,local(\'v41\')),sheet(ctx,local(\'bridge\'))','sheet(ctx,styles)').replace('margin:0!important;padding:0!important}', 'margin:0!important;padding:0!important;overflow-x:clip!important}')
css='\n'.join(Path(x).read_text() for x in ['ui.css',d/'src/css/v41.css',d/'src/css/bridge.css'])
# Decorative asset only for legacy white pages outside the V4.1 shell.
css=css.replace('../../../protea_vivo/v4.1/assets/img/protea/vertebra.png','data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=')
licenses='\n'.join(Path(f+'.txt').read_text() for f in ['uikit','roboto','montserrat'])
head="""(() => {
'use strict';
if (location.pathname.replace(/\\/$/,'')!=='/protea-v41-migracion-review') return;
const base='';
"""
head+='const media=Promise.resolve('+json.dumps(images)+');\n'
head+='const styles='+json.dumps(css,ensure_ascii=False)+';\nconst fontFiles='+json.dumps({f:encode(f.lower()+'.ttf') for f in ['Roboto','Montserrat']})+';\n'
save('home-r3','/*! '+licenses+' */\n'+head+(js+'\n'+bridge).replace('export ','')+'\n})();')
