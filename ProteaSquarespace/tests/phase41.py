"""From repository root with Playwright, chromium, ui.css (UIkit 3.21.16) and variable roboto.ttf, montserrat.ttf."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,shutil
out=Path('ProteaSquarespace/tests/evidence-41')
out.mkdir(exist_ok=True)
fixture="""<!doctype html><meta charset=utf-8><link rel=stylesheet href="/ProteaSquarespace/backups/2026-12-07-pre-migracion/css/core.css"><style>body{margin:0}</style>
<div class=sqs-layout><div class=sqs-row><div data-protea-page=review-41></div></div>
<div class=sqs-row><i data-protea-slot=actualidad></i><a href="#native">Blog QA</a></div>
<div class=sqs-row><i data-protea-slot=contacto-final></i><form><input><button>QA</button></form></div></div>
<script>window.formQA=document.querySelector('form');formQA.onsubmit=e=>{window.sent=!e.defaultPrevented;e.preventDefault()}</script>
<script type=module>import {sync} from '/ProteaSquarespace/integrations/brine.js';window.sync=sync</script>"""
errors=[]
assets=set()
def route(r):
 u=r.request.url
 if 'fonts.googleapis.com' in u:
  return r.fulfill(content_type='text/css',headers={'Access-Control-Allow-Origin':'*'},body=''.join('@font-face{font-family:'+f+';font-weight:100 900;src:url(https://fixture.test/'+f.lower()+'.ttf)}' for f in ['Montserrat','Roboto']))
 f='ui.css' if 'cdn.jsdelivr.net' in u else u.split('fixture.test/')[-1]
 if f=='blog':return r.fulfill(content_type='text/html',body='<article class="BlogList-item"><a class="BlogList-item-title" href="/blog/item">QA</a></article>')
 if f in ['protea-v41-migracion-review','other']:return r.fulfill(body=fixture,content_type='text/html')
 if f.endswith(('.png','.webp')):assets.add(f)
 if not Path(f).is_file():errors.append(f);return r.abort()
 r.fulfill(path=f)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport=dict(width=1440,height=900))
 p.route('**/*',route)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 r=dict(version=b.version,errors=errors,views=[],anchors=[])
 def snap(name):p.screenshot(path=out/(name+'.jpg'),quality=84)
 def ready():p.wait_for_function("window.sync?.()?.__PROTEA_V3_LOAD_REPORT__?.phase==='complete'")
 def active():return p.locator('.rail-item[aria-current]').get_attribute('href')
 try:
  p.goto('https://fixture.test/other')
  assert not p.locator('canvas').count()
  p.goto('https://fixture.test/protea-v41-migracion-review')
  p.locator('.v3-preloader').wait_for(state='attached',timeout=8000)
  snap('loader')
  ready()
  r['loader']=p.evaluate('sync().__PROTEA_V3_LOAD_REPORT__')
  assert not r['loader']['failedTasks'] and not r['loader']['timedOut'] and len(assets)==12
  snap('hero')
  p.mouse.move(1140,425)
  p.locator('[data-rail-group=becoming-adaptive] .rail-item').hover()
  p.locator('.v41-rail-tab[href="#entrenar"]').click()
  p.wait_for_function("location.hash==='#entrenar' && window.sync().progress>0.05")
  p.wait_for_timeout(1100)
  snap('viva')
  r['progress']=[p.evaluate('sync().progress')]
  for link in p.locator('.rail-item,.v41-rail-tab').all():
   id=link.get_attribute('href')
   want=p.locator(id).evaluate("""e=>{scrollBy(0,e.getBoundingClientRect().top-70);const s=e.closest('section').id;return s==='colapso'?'#observatorio':'#'+s}""")
   p.wait_for_timeout(180)
   r['anchors'].append([id,active(),want])
   assert active()==want,id
  p.wait_for_timeout(850)
  r['progress'].append(p.evaluate('sync().progress'))
  assert r['progress'][1]>r['progress'][0]
  p.locator('form button').click()
  assert p.evaluate('sent && formQA===document.querySelector("form")')
  p.evaluate('history.replaceState({}, "",location.pathname);scrollTo(0,0)')
  for w,h in [(1440,900),(1920,1080),(960,720),(1024,768),(768,1024),(390,844),(844,390),(390,844),(1440,900)]:
   p.set_viewport_size(dict(width=w,height=h))
   p.wait_for_timeout(650)
   v=p.locator('[data-protea-host]').evaluate("""e=>{let q=s=>e.shadowRoot.querySelector(s).getBoundingClientRect();return [innerWidth,innerHeight,document.documentElement.scrollWidth,q('.v3-content').width/q('.consolidation-grid').width,q('.protea-button-primary').x,q('.section-rail').width,q('#protea-canvas').width,[...e.shadowRoot.querySelectorAll('canvas')].every(c=>getComputedStyle(c).pointerEvents==='none')]}""")
   r['views'].append(v)
   assert v[2]<=w and v[-1] and v[6]>0 and (abs(v[3]-.8)<.01 if w>=960 else not v[5])
   if w in (390,844,768):snap(str(w))
   if w==390:
    p.locator('.mobile-menu-button').click()
    p.locator('[aria-controls=v41-mobile-iao]').click()
    p.locator('#v41-mobile-iao a[href="#metodo-iao"]').click()
    p.wait_for_timeout(1600)
    assert active()=='#iao'
    p.evaluate('history.replaceState({}, "",location.pathname);scrollTo(0,0)')
  assert r['views'][0][4]==r['views'][-1][4]
  p.emulate_media(reduced_motion='reduce')
  p.wait_for_function("window.sync()?.__PROTEA_V3_LOAD_REPORT__?.revealDurationMs<1000 && sync().__PROTEA_V3_LOAD_REPORT__.phase==='complete'")
  def frame():return p.locator('#protea-canvas').evaluate('c=>c.toDataURL()')
  a=frame();p.wait_for_timeout(450);assert a==frame()
  p.evaluate("document.body.classList.add('sqs-edit-mode-active')")
  assert p.evaluate("!sync() && formQA===document.querySelector('form')")
  p.evaluate("document.body.classList.remove('sqs-edit-mode-active')")
  ready()
  assert p.locator('canvas').count()==2
  p.evaluate("history.pushState({},'','/other');document.querySelector('[data-protea-page]').remove()")
  p.wait_for_timeout(400)
  assert p.evaluate("!sync() && formQA===document.querySelector('form')")
  assert not errors
  r['complete']=True
 finally:
  print(errors,r['views'],r.get('complete'))
  (out/'result.json').write_text(json.dumps(r,indent=2))
  b.close()
