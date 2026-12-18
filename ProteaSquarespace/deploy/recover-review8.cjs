// Read a local archive or download the exact public REVIEW asset. Never execute downloaded code.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path'),assert=require('node:assert/strict');
const expected='2d041e6c0a1784f5b0f6c7ce119ef4d541f1f5f40a33f05c004d77978e6a8426';
async function main(){
 const file='protea41-home-r8.js',source=process.argv[2]||path.join('dist41',file);
 let bytes;
 if(fs.existsSync(source))bytes=fs.readFileSync(source);
 else{
  const response=await fetch('https://www.protea.blue/s/'+file,{signal:AbortSignal.timeout(90000)});
  if(!response.ok)throw Error('HTTP '+response.status);
  bytes=Buffer.from(await response.arrayBuffer());
 }
 assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),expected,'El paquete no coincide con el instalado. No sustituir la fuente.');
 const original=bytes.toString('utf8'),begin=original.indexOf('function setupReview8(ctx){'),end=original.indexOf('function lifecycle()',begin);
 assert(begin>0&&end>begin);
 const image=original.match(/"assets\/img\/client\/marcelo-conferencia-v41.png":"data:image\/webp;base64,([^"]+)"/);
 const logo=original.match(/pv-logo8\\" src=\\"data:image\/svg\+xml;base64,([\w+/=]+)/);
 assert(image&&logo);
 const dir=fs.mkdtempSync(path.resolve('review8-'));
 const write=(name,content)=>fs.writeFileSync(path.join(dir,name),content,{flag:'wx'});
 write(file,bytes);
 write('review8.js',original.slice(begin,end));
 write('DC307808.webp',Buffer.from(image[1],'base64'));
 write('protea8.svg',Buffer.from(logo[1],'base64'));
 const hook="const region=doc.querySelector('.BlogItem-body,.blog-item-content,article .sqs-layout,article');";
 assert(original.includes(hook));
 const candidate=original.replace(hook,"const region=doc.querySelector('.BlogItem-body,.blog-item-content,article .sqs-layout')||doc.querySelector('article');")
 .replace("child.matches('script,style,form,iframe,button,noscript,svg,nav,footer,header')","child.matches('script,style,form,iframe,button,noscript,svg,nav,footer,header,.sqs-share-buttons,.sqs-simple-like,.BlogItem-share,.BlogItem-meta,.BlogItem-pagination,.sqs-block-socialaccountlinks')")
 .replace('copy(region,frag);',function(){return [
  'copy(region,frag);',
  'const norm=s=>s.trim().replace(/\\s+/g," ").toLowerCase();',
  'const heading=norm(a.querySelector("h3").textContent);',
  'const first=Array.from(frag.childNodes).find(n=>n.textContent.trim());',
  'if(first&&norm(first.textContent)===heading)first.remove();',
  'for(const n of frag.querySelectorAll("a"))if(/^(?:Pinterest|Facebook|Twitter|LinkedIn)\\s*\\d+$|^\\d+ Likes?$/i.test(n.textContent.trim()))n.remove();',
  'if(!frag.querySelector("img")&&a.querySelector("img"))frag.prepend(a.querySelector("img").cloneNode(true));'
 ].join('\n')});
 assert(candidate.includes('const heading=norm('));
 write('protea41-home-r8b.js',candidate);
 write('review-r8b.html',fs.readFileSync(path.join(__dirname,'review-r8.html'),'utf8').replace('home-r8.js','home-r8b.js'));
 console.log(dir);
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
