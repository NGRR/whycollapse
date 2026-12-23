const fs=require('fs'),assert=require('assert'),crypto=require('crypto');
const base='ProteaSquarespace/deploy/',slug='/protea-v41-migracion-review';
let js=fs.readFileSync('dist41/protea41-home-r9.js','utf8');
assert.equal(crypto.createHash('sha256').update(js).digest('hex'),'e8ea724af59003d4952c9cfb64da681f952afd3ab265727041706f79e2f5fdb0');
let head=fs.readFileSync(base+'review-r10.html','utf8').replace(/^\uFEFF/,'').trim();
assert.equal(js.split(slug).length,3);
const routes="['','"+slug+"'].includes(location.pathname.replace(/\\/$/,''))";
js=js.replace(/location\.pathname\.replace\([^)]*\)!=="\/protea-v41-migracion-review"/,'!'+routes)
 .replace(/location\.pathname\.replace\([^)]*\) === '\/protea-v41-migracion-review'/,routes);
head=head.replace(/location\.pathname\.replace\([^)]*\)==='\/protea-v41-migracion-review'/,routes).replace('home-r9.js','home-r11.js');
assert(js.split(routes).length===3&&head.includes(routes)&&head.includes('home-r11.js'));
for(const path of [base,'dist41/'])fs.writeFileSync(path+'review-r11.html',head);
fs.writeFileSync('dist41/protea41-home-r11.js',js);
console.log(head.length,crypto.createHash('sha256').update(js).digest('hex'));
