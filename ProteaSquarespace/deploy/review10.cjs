const fs=require('fs'),path=require('path');
const read=name=>fs.readFileSync(path.resolve(__dirname,name),'utf8');
const module10=read('../src/js/review10.js').replace("/*CSS*/''",()=>JSON.stringify(read('../src/css/review10.css')));
const html=read('review-r9.html').replace('function mount(){',()=>module10+'\n  function mount(){\n   review10(root);');
if(!html.includes('review10(root);')||html.split('home-r9.js').length!==2)throw Error('R9');
fs.writeFileSync(path.resolve(__dirname,'review-r10.html'),html);
