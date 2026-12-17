const fs=require('node:fs'),sharp=require('sharp'),assert=require('node:assert/strict');
const dir='dist41/',read=n=>fs.readFileSync(dir+n,'utf8');
async function encode(src,lossless){
 const input=Buffer.from(src.split(',')[1],'base64');
 const output=await sharp(input).webp({quality:87,alphaQuality:100,lossless,effort:5}).toBuffer();
 if(output.length>=input.length)return src;
 if(lossless){
  const decoded=async b=>sharp(b).ensureAlpha().raw().toBuffer();
  const a=await decoded(input),b=await decoded(output);assert.equal(a.length,b.length);
  for(let i=0;i<a.length;i+=4)if(a[i+3]!==b[i+3]||a[i+3]&&(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2]))return src;
 }
 return 'data:image/webp;base64,'+output.toString('base64');
}
(async()=>{
 let js=read('protea41-home-r4.js');
 for(const [src] of [...js.matchAll(/data:image\/png;base64,[\w+/=]+/g)])js=js.replace(src,await encode(src,true));
 const pack={};
 for(const n of ['equipo','editorial']){
  const input=read('protea41-'+n+'-r4.js');
  const d=JSON.parse(input.slice(input.indexOf('pictures=')+9,input.indexOf(';document.dispatchEvent')));
  for(const [k,v] of Object.entries(d))if(k!=='vertebra')pack[k]=await encode(v,k.includes('/clientes/'));
 }
 console.log(js.length,JSON.stringify(pack).length);
 assert.equal(Object.keys(pack).length,83);
 js=js.replace(/const pack=\{\.\.\.document.getElementById\('pv41-editorial'\).*?\};/,'const pack='+JSON.stringify(pack)+';');
 assert(!js.includes("getElementById('pv41-editorial')"));new Function(js);
 const head=read('review-r4.html').split('<script async')[0].replace('home-r4','home-r6');
 fs.writeFileSync(dir+'review-r6.html',head);
 fs.writeFileSync(dir+'protea41-home-r6.js',js);
 console.log(Buffer.byteLength(js));assert(Buffer.byteLength(js)<20000000);
})();
