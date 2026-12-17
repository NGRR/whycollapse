import assert from 'node:assert/strict';
import {markup,config} from '../src/js/structure.js';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const {blobs}=JSON.parse(readFileSync(new URL('../src/manifest.json',import.meta.url)));
const ids=[...markup.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
const links=new Set([...markup.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]));
assert.equal(links.size,18);
for(const id of links)assert(ids.includes(id),id);
assert.equal((markup.match(/<canvas /g)||[]).length,2);
assert(!markup.includes('mailto:'));
for(const p of [...config.growthLayers.map(x=>x.path),config.finalTexturePath])assert(blobs['protea_vivo/v4.1/'+p]);
let count=0;
for(const [p,sha] of Object.entries(blobs)){
 if (!p.match(/\.(webp|png)$/)) continue;
 const bytes=readFileSync(p);
 assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),sha,p);
 count++;
}
assert.equal(count,12);
console.log('2 canvas, 18 unique anchor targets, 12 original Git assets verified');
