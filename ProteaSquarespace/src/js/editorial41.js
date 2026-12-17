// Inside the REVIEW shadow root only. The native form owns delivery and spam protection.
function editorial(ctx,host){
 const {root,listen,repeat,reduced}=ctx;
 const all=(el,q)=>Array.from(el.querySelectorAll(q));
 const images=()=>{const pack={...document.getElementById('pv41-editorial')?.pictures,...document.getElementById('pv41-equipo')?.pictures};
  if(pack?.vertebra)ctx.body.style.setProperty('--pv-vertebra','url("'+pack.vertebra+'")');
  if(pack) for(const img of all(root,'img[data-pv-src]')){
   const src=pack[img.dataset.pvSrc]; if(src&&!img.hasAttribute('src'))img.src=src;
  }
 };
 listen(document,'pv41:photos',images);images();
 const tabs=all(root,'.v41-client-tabs li'), panels=all(root,'.v41-client-category');
 function activate(i){
  tabs.forEach((t,j)=>{t.classList.toggle('uk-active',i===j);t.firstElementChild.setAttribute('aria-pressed',String(i===j))});
  panels.forEach((t,j)=>{t.classList.toggle('uk-active',i===j);t.hidden=i!==j});
 }
 tabs.forEach((t,i)=>listen(t,'click',e=>{e.preventDefault();activate(i)}));activate(0);
 for(const box of all(root,'[uk-slideshow]')){
  const slides=all(box,'.uk-slideshow-items > li'),controls=all(box,'[uk-slideshow-item]');
  if(!slides.length)continue;
  let current=0,x;
  function show(i){
   current=(i+slides.length)%slides.length;
   slides.forEach((s,j)=>{s.classList.toggle('uk-active',j===current);s.hidden=j!==current});
   controls.forEach(c=>{const on=c.getAttribute('uk-slideshow-item')===String(current);
    c.classList.toggle('uk-active',on);if(on)c.setAttribute('aria-current','true');else c.removeAttribute('aria-current')});
  }
  controls.forEach(c=>listen(c,'click',e=>{e.preventDefault();const n=c.getAttribute('uk-slideshow-item');show(n==='next'?current+1:n==='previous'?current-1:Number(n))}));
  listen(box,'touchstart',e=>{x=e.touches[0].clientX},{passive:true});
  listen(box,'touchend',e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55)show(current-Math.sign(dx))},{passive:true});
  show(0);
  if(!reduced&&box.getAttribute('uk-slideshow').includes('autoplay: true'))repeat(()=>{
   if(!document.hidden&&box.offsetWidth&&!box.matches(':hover,:focus-within'))show(current+1)
  },7000);
 }
 const native=host.querySelector('.sqs-block-form');
 const guided=root.querySelector('.v3-guided-contact');
 if(!native){guided.hidden=true;return}
 const status=guided.querySelector('.contact-status');
 const submit=guided.querySelector('button[type=submit]');
 const next=guided.querySelector('[data-contact-step="2"] [data-contact-next]');
 const slot=root.querySelector('slot[name="contacto-final"]');
 guided.noValidate=true;
 const fields=()=>({
  first:native.querySelector('input[autocomplete="given-name"],input[id*="fname"],input[name="fname"]'),
  last:native.querySelector('input[autocomplete="family-name"],input[id*="lname"],input[name="lname"]'),
  email:native.querySelector('input[type=email]'),
  subject:all(native,'input[type=text]').find(n=>!n.closest('.name,.name-fieldset')&&!/fname|lname|given-name|family-name/i.test(n.id+n.name+n.autocomplete)),
  body:native.querySelector('textarea'),
  send:native.querySelector('button[type=submit],input[type=submit],.form-submit-button')
 });
 function reveal(message){
  native.removeAttribute('data-pv-compact');slot.hidden=false;
  submit.hidden=true;status.textContent=message;
 }
 function prepare(){
  const f=fields(), data=new FormData(guided);
  if(!Object.values(f).every(Boolean)||new Set(Object.values(f)).size!==6){
   reveal('Completa el formulario de Squarespace para enviar tu solicitud.');return false;
  }
  const names=data.get('nombre').trim().split(/\s+/);
  if(names.length<2){status.textContent='Incluye nombre y apellido para continuar.';return false}
  const values={first:names.shift(),last:names.join(' '),email:data.get('correo').trim(),
   subject:'Consulta a Protea · '+data.get('organizacion').trim(),
   body:['Situación: '+data.get('situacion').trim(),'Señales: '+(data.getAll('senales').join(' · ')||'—'),'Organización: '+data.get('organizacion').trim(),'Política de privacidad aceptada'].join('\n\n')};
  for(const [key,v] of Object.entries(values)){
   const el=f[key];
   const proto=el.tagName==='INPUT'?HTMLInputElement.prototype:HTMLTextAreaElement.prototype;
   Object.getOwnPropertyDescriptor(proto,'value').set.call(el,v);
   for(const event of ['input','change'])el.dispatchEvent(new Event(event,{bubbles:true}));
  }
  return values;
 }
 listen(next,'click',e=>{
  const name=guided.elements.nombre;
  name.setCustomValidity(name.value.trim().split(/\s+/).length<2?'Indica tu nombre y apellido.':'');
  if(!name.checkValidity()){e.preventDefault();e.stopPropagation();name.reportValidity()}
 });
 listen(guided.elements.nombre,'input',e=>e.target.setCustomValidity(''));
 listen(guided,'submit',e=>{
  e.preventDefault();
  if(guided.dataset.currentStep!=='3'||!guided.checkValidity()||submit.disabled)return;
  const expected=prepare();if(!expected)return;
  submit.disabled=true;
  ctx.raf(()=>{
   const f=fields();
   if(!f.send||Object.entries(expected).some(([k,v])=>f[k]?.value!==v||!f[k].checkValidity())){
    reveal('Comprueba los datos en el formulario de Squarespace.');return;
   }
   status.textContent='Enviando solicitud…';
   native.setAttribute('data-pv-compact','');
   slot.hidden=false;
   f.send.click();
  });
 });
 listen(guided,'click',e=>{
  if(e.target.closest('[data-contact-back]')){native.removeAttribute('data-pv-compact');slot.hidden=true;submit.hidden=false;submit.disabled=false;status.textContent=''}
 });
 const watch=new MutationObserver(()=>{
  if(slot.hidden)return;
  const done=native.querySelector('.form-submission-text,.form-submission-html,.form-submission-text-wrapper');
  if(done&&done.getClientRects().length&&!native.querySelector('form')?.getClientRects().length){guided.hidden=true;return}
  if(!native.hasAttribute('data-pv-compact'))return;
  const error=all(native,'.form-error,.field-error,[aria-invalid=true],.form-submission-error').find(e=>e.textContent.trim()||e.getAttribute('aria-invalid')==='true');
  if(error)reveal('Squarespace solicita revisar el formulario.');
  else if(native.querySelector('iframe[src*="recaptcha"]'))status.textContent='Completa la verificación si se solicita.';
 });
 watch.observe(native,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']});
 ctx.dispose(()=>watch.disconnect());
}

