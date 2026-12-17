import { blog } from '../src/js/blog.js';
import { hero } from '../src/js/hero.js';
import { viva } from '../src/js/viva.js';
import { loader } from '../src/js/loader.js';
import { navigation } from '../src/js/navigation.js';
import { markup, config } from '../src/js/structure.js';

const base = new URL('../../protea_vivo/v4.1/', import.meta.url).href;
const ui = 'https://cdn.jsdelivr.net/npm/uikit@3.21.16/dist/css/uikit.min.css';
const fonts = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap';
const local = name => new URL('../src/css/' + name + '.css', import.meta.url).href;

function lifecycle() {
  const controller = new AbortController();
  const { signal } = controller;
  const frames = new Set(), timers = new Set(), intervals = new Set(), cleanups = [];
  function schedule(pool, start, fn, delay) {
    if (signal.aborted) return 0;
    const id = start(time => {
      pool.delete(id);
      if (!signal.aborted) fn(time);
    }, delay);
    pool.add(id);
    return id;
  }
  return {
    signal, events: new EventTarget(), status: {},
    listen(target, type, fn, options = {}) {
      target.addEventListener(type, fn, { ...options, signal });
    },
    raf: fn => schedule(frames, requestAnimationFrame, fn),
    cancelRaf(id) { frames.delete(id); cancelAnimationFrame(id); },
    later: (fn, delay) => schedule(timers, setTimeout, fn, delay),
    cancelLater(id) { timers.delete(id); clearTimeout(id); },
    repeat(fn, delay) {
      if (signal.aborted) return 0;
      const id = setInterval(fn, delay);
      intervals.add(id);
      return id;
    },
    stopRepeat(id) { intervals.delete(id); clearInterval(id); },
    dispose(fn) { cleanups.push(fn); },
    destroy() {
      if (signal.aborted) return;
      controller.abort();
      frames.forEach(id => cancelAnimationFrame(id));
      timers.forEach(id => clearTimeout(id));
      intervals.forEach(id => clearInterval(id));
      for (const cleanup of cleanups.reverse()) cleanup();
    }
  };
}

function sheet(ctx, href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = () => reject(new Error('CSS no disponible ' + href));
    ctx.root.append(link);
  });
}

async function typography(ctx) {
  const css = await fetch(fonts,{signal:ctx.signal}).then(r=>r.text());
  if (ctx.signal.aborted) return;
  const rules = new CSSStyleSheet();
  rules.replaceSync(css);
  for (const rule of rules.cssRules) {
    if (rule.type !== CSSRule.FONT_FACE_RULE) continue;
    const style = rule.style;
    const family = style.fontFamily.replace(/['"]/g, '');
    if (!['Roboto','Montserrat'].includes(family)) continue;
    const font = new FontFace('PV41' + family, style.getPropertyValue('src'), {
      weight:style.fontWeight, style:style.fontStyle || 'normal',
      unicodeRange:style.unicodeRange || 'U+0-10FFFF', display:'swap'
    });
    document.fonts.add(font);
    ctx.dispose(() => document.fonts.delete(font));
  }
}

function menu(ctx) {
  const panel = ctx.root.getElementById('mobile-menu');
  const toggle = ctx.root.querySelector('.mobile-menu-button');
  const close = panel.querySelector('.uk-offcanvas-close');
  const shell = ctx.root.querySelector('.protea-shell');
  panel.querySelector('.uk-offcanvas-bar').classList.add('uk-offcanvas-bar-animation');
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label','Navegación');
  let hide;
  ctx.closeMenu = (restore = true) => {
    if (panel.hidden) return;
    panel.classList.remove('uk-open');
    toggle.setAttribute('aria-expanded','false');
    panel.inert = true;
    shell.inert = false;
    if (restore) toggle.focus({preventScroll:true});
    hide = ctx.later(() => { panel.hidden = true; }, ctx.reduced ? 0 : 300);
  };
  ctx.listen(toggle, 'click', () => {
    ctx.cancelLater(hide);
    panel.hidden = panel.inert = false;
    toggle.setAttribute('aria-expanded','true');
    shell.inert = true;
    panel.getBoundingClientRect();
    panel.classList.add('uk-open');
    close.focus({preventScroll:true});
  });
  ctx.listen(close, 'click', () => ctx.closeMenu());
  ctx.listen(panel, 'click', e => { if (e.target === panel) ctx.closeMenu(); });
  ctx.listen(panel, 'keydown', e => { if (e.key === 'Escape') ctx.closeMenu(); });
  ctx.listen(window, 'resize', () => { if (innerWidth >= 960) ctx.closeMenu(false); });
}

// Only rows explicitly marked for projection participate. Never clone a CMS block.
function project(ctx, node, host) {
  const layout = node.closest('.sqs-layout');
  if (!layout) return;
  for (const tag of layout.querySelectorAll('[data-protea-slot], #block-yui_3_17_2_1_1797471675121_1704.sqs-block-form')) {
    const row = tag.closest('.sqs-row');
    const name = tag.dataset.proteaSlot || 'contacto-final';
    if (!row || row.contains(node) || row.parentElement !== layout ||
        ![...ctx.root.querySelectorAll('slot')].some(slot => slot.name === name)) continue;
    const pin = document.createComment('Protea ' + name);
    const original = row.getAttribute('slot');
    row.before(pin);
    row.slot = name;
    host.append(row);
    ctx.dispose(() => {
      if (original === null) row.removeAttribute('slot');
      else row.slot = original;
      if (pin.parentNode && row.parentNode === host) pin.replaceWith(row);
      else pin.remove();
    });
  }
}

function mount(node) {
  const ctx = lifecycle();
  const host = document.createElement('div');
  host.dataset.proteaHost = '41';
  const root = host.attachShadow({mode:'open'});
  const html = document.createElement('div');
  html.className = 'pv-html';
  const body = document.createElement('div');
  body.className = 'pv-body protea-review protea-v3 protea-v4';
  const settings = JSON.parse(JSON.stringify(config));
  for (const layer of settings.growthLayers) layer.path = base + layer.path;
  settings.finalTexturePath = base + settings.finalTexturePath;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  Object.assign(ctx,{root,html,body,config:settings,base,reduced:motion.matches});
  node.append(host);
  ctx.dispose(() => host.remove());
  ctx.listen(motion, 'change', () => { stop(); sync(); });
  const guard = ctx.later(() => fail(new Error('Tiempo de espera de estilos')), 20000);
  function fail(error) {
    if (ctx.signal.aborted) return;
    node.dataset.proteaError = 'true';
    ctx.destroy();
    console.error('Protea REVIEW', error);
  }
  Promise.all([sheet(ctx,ui),sheet(ctx,local('v41')),sheet(ctx,local('bridge')),typography(ctx)]).then(() => {
    if (ctx.signal.aborted) return;
    ctx.cancelLater(guard);
    body.innerHTML = markup;
    html.append(body);
    root.append(html);
    project(ctx,node,host);
    menu(ctx);
    blog(ctx).catch(e=>{if (!ctx.signal.aborted) console.warn('Protea Blog',e)});
    const page=node.closest('#page-6b233cc20fc7fb66446dc970');
    if (page) {
      const style=document.createElement('style');
      style.textContent=`
        body#collection-6b233cc20fc7fb66446dc970:has([data-protea-host]){margin:0!important;padding:0!important}
        #collection-6b233cc20fc7fb66446dc970 [data-protea-host] .form-block {font:400 16px/1.5 PV41Roboto,sans-serif;color:white}
        #collection-6b233cc20fc7fb66446dc970 [data-protea-host] .form-block :is(label,legend,.title,.description,.caption-text,.required,span){color:white!important;font-family:PV41Roboto,sans-serif!important}
        #collection-6b233cc20fc7fb66446dc970 [data-protea-host] .form-block :is(input:not([type=submit]),textarea){color:white!important;background:rgba(0,17,51,.45)!important;border:1px solid rgba(255,255,255,.55)!important}
        #collection-6b233cc20fc7fb66446dc970 [data-protea-host] .form-block button[type=submit]{background:#0066ff!important;color:white!important;border-radius:999px!important;font-family:PV41Montserrat,sans-serif!important}
        #collection-6b233cc20fc7fb66446dc970:has([data-protea-host]) :is(.Mobile,.Header,.Footer){display:none!important}
        #collection-6b233cc20fc7fb66446dc970:has([data-protea-host]) :is(.Main-content,.Site-inner,.Site,.Main--page){padding:0!important;margin:0!important;max-width:none!important;width:100%!important;transform:none!important}
      `;
      node.append(style);
      ctx.dispose(()=>style.remove());
    }
    navigation(ctx);
    body.getBoundingClientRect();
    loader(ctx);
    hero(ctx);
    viva(ctx);
    const box = new ResizeObserver(() => ctx.events.dispatchEvent(new Event('resize')));
    box.observe(host);
    ctx.dispose(() => box.disconnect());
  }).catch(fail);
  return {node,host,ctx};
}

let active;
function stop() {
  active?.ctx.destroy();
  active = undefined;
}
export function sync() {
  const layout=document.getElementById('page-6b233cc20fc7fb66446dc970');
  if(layout && document.body.id==='collection-6b233cc20fc7fb66446dc970' && !layout.querySelector('[data-protea-page]')){
    const marker=document.createElement('div');
    marker.dataset.proteaPage='review-41';
    layout.prepend(marker);
  }
  const nodes = document.querySelectorAll('[data-protea-page="review-41"]');
  const ok = location.pathname.replace(/\/$/, '') === '/protea-v41-migracion-review' && nodes.length === 1 &&
    !document.querySelector('body.sqs-edit-mode-active, html.sqs-edit-mode-active, body.sqs-edit-mode, html.sqs-edit-mode');
  if (active && (!ok || active.node !== nodes[0] || !active.host.isConnected)) stop();
  if (ok && !active && !nodes[0].dataset.proteaError && !nodes[0].querySelector('[data-protea-host]')) active = mount(nodes[0]);
  return active?.ctx.status;
}
const observer = new MutationObserver(sync);
function watch() {
  for (const el of [document.documentElement, document.body]) {
    observer.observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  }
  sync();
}
function suspend() { observer.disconnect(); stop(); }
window.addEventListener('pagehide', suspend);
window.addEventListener('pageshow', watch);
window.addEventListener('popstate', sync);
watch();
