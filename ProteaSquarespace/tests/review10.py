import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess,json,re
base=Path(__file__).resolve().parents[1]
def read(f):return (base/f).read_text(encoding='utf-8-sig')
subprocess.run(['node',base/'deploy/review10.cjs'],check=True)
transform=read('deploy/review9.cjs')
ops=transform[transform.index("sub('let version"):transform.index("sub('root.append")]
r9=subprocess.check_output(['node','-e',"let s=require('fs').readFileSync(0,'utf8');function sub(a,b){s=s.replace(a,()=>b)}"+ops+'process.stdout.write(s)'],input=read('src/js/review8.js').encode()).decode()
markup=read('../protea_vivo/v4.1/index.html').split('<body',1)[1].split('>',1)[1].split('</body>')[0]
markup=re.sub('<script.*?</script>','',markup,flags=re.S)
css=read('src/css/v41.css')+r9.split('css.textContent=`')[1].split('`;')[0]
js=read('src/js/navigation.js').replace('export function','function')+r9[r9.index('function blog8'):]
js+="""
const root=document.querySelector('[data-protea-host]').attachShadow({mode:'open'});
root.innerHTML=HTML;
const body=root.querySelector('.pv-body'),html=body.parentElement,logo=document.createElement('span'),lock=document.documentElement;
const listen=(e,...a)=>e.addEventListener(...a),ctx={listen,root,body,html,events:new EventTarget(),raf:requestAnimationFrame.bind(window),cancelRaf:cancelAnimationFrame.bind(window),later:setTimeout.bind(window),cancelLater:clearTimeout.bind(window),closeMenu(){}};
const home=root.querySelector('.v41-current-categories');home.replaceChildren();
home.insertAdjacentHTML('afterend','<a href="/blog">Archivo</a>');
document.documentElement.classList.remove('pv41-start');
navigation(ctx);
""".replace('=HTML;', '='+json.dumps('<style>'+css+'</style><div class="pv-html"><div class="pv-body">'+markup+'</div></div>')+';')
js+=r9[r9.index('function modal('):r9.index('const popup=')]+'blog8(ctx,modal);'
fixture=read('deploy/review-r10.html')+'<body id="collection-6b233cc20fc7fb66446dc970"><div class="gdpr-cookie-banner BOTTOM" style="position:fixed;bottom:0;width:100%;height:84px;z-index:99999"></div><div data-protea-host></div></body>'
blog=''.join(f'<article class="BlogList-item {"category-noticias" if n%2 else ""} {"tag-destacado" if n==4 else ""}"><a class="BlogList-item-title" href="/blog/{n}">Publicación de prueba {n}</a><time datetime="2026-12-0{n}"></time><img data-src="/photo"></article>' for n in (1,3,6,2,7,4,5))
def route(r):
 path=r.request.url.split('invalid')[-1]
 if path.startswith('/s/'):return r.fulfill(content_type='application/javascript',body=js)
 if path=='/photo':return r.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="30" height="20"/>')
 if path.startswith('/blog'):return r.fulfill(content_type='text/html',body=blog if path=='/blog' else '<article><div class="BlogItem-body"><p>Lectura</p></div></article>')
 if path.startswith('/protea-'):return r.fulfill(content_type='text/html',body=fixture)
 r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 for width in [1440,820,390]:
  p=b.new_page(viewport={'width':width,'height':850},reduced_motion='reduce')
  p.set_default_timeout(4000)
  errors=[]
  p.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
  p.route('**/*',route)
  p.goto('https://fixture.invalid/protea-v41-migracion-review')
  q=lambda s:p.locator(s).first
  q('.pv10-card').wait_for(state='attached')
  assert p.locator('.pv10-feed a').count()==6 and q('.pv10-feed a').get_attribute('href')=='/blog/7'
  def jump(s):q(s).evaluate('e=>e.click()')
  y=lambda:p.evaluate('Math.round(scrollY)')
  def start(s):q(s).evaluate('e=>e.scrollIntoView({behavior:"instant",block:"center"})')
  start('#equipo');initial=y()
  jump('.rail-item[href="#actualidad"]');p.wait_for_timeout(180)
  assert abs(initial-y())>200
  assert q('.pv10-return').evaluate('e=>e.getBoundingClientRect().bottom<innerHeight-84')
  q('.pv10-return').click();assert abs(initial-y())<=1
  start('#iao a[href="#contacto-final"]');initial=y()
  jump('#iao a[href="#contacto-final"]');p.wait_for_timeout(180)
  assert abs(initial-y())>200
  assert q('.pv10-return').evaluate('e=>e.getBoundingClientRect().bottom<innerHeight-84')
  q('.pv10-return').click();assert abs(initial-y())<=1
  start('.pv10-feed')
  q('.pv10-tools button:nth-child(2)').click()
  assert p.locator('.pv10-feed a').count()==4
  jump('#actualidad a[href="/blog"]')
  q('.pv10-picks a').wait_for()
  assert q('.pv10-picks a').get_attribute('href')=='/blog/4'
  assert q('.pv8-blog').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
  q('.pv10-picks a').click()
  q('.pv8-story .pv10-meta').wait_for()
  q('.pv8-story p').wait_for()
  assert 'Lectura' in q('.pv8-story').inner_text()
  jump('.pv8-back');q('.pv10-picks').wait_for()
  jump('.pv10-picks a');q('.pv8-story p').wait_for()
  jump('.pv8-blog nav a[href="#iao"]');q('.pv10-return').wait_for();p.wait_for_timeout(150)
  jump('.pv10-return');q('.pv8-story p').wait_for()
  assert 'Publicación de prueba 4' in q('.pv8-story').inner_text()
  assert not errors
  print(width,'OK',initial)
  p.close()
 b.close()
