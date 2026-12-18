const fs=require('fs'),sharp=require('sharp'),{PDFDocument}=require('pdf-lib');
(async()=>{
 const p=(await PDFDocument.load(fs.readFileSync('stage/r8/logo.ai'))).getPage(0);
 const stream=require('zlib').inflateSync(p.node.Contents().contents).toString();
 let color='#fc5c02',x=0,y=0,d='',body='';
 for(const line of stream.trim().split(/\n/)){
  let a=line.trim().split(/\s+/),op=a.pop(),n=a.map(Number);
  if(op==='cm'){x=n[5];y=n[6]}
  if(op==='Q')x=y=0;
  if(op==='scn'&&n[0]===0)color='#0035b9';
  if(['m','l','c'].includes(op))d+=op.toUpperCase()+n.map((v,i)=>+(v+(i%2?y:x)).toFixed(4)).join(' ');
  if(op==='h')d+='Z';
  if(op==='re'&&n[2]<0)d+='M'+n[0]+' '+n[1]+'h'+n[2]+'v'+n[3]+'h'+(-n[2])+'Z';
  if(op==='f'){body+='<path fill="'+color+'" d="'+d+'"/>';d=''}
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><g transform="translate(0 720) scale(1 -1)">'+body+'</g></svg>';
 const {data,info}=await sharp(Buffer.from(svg)).png().toBuffer().then(b=>sharp(b).trim({threshold:1}).png().toBuffer({resolveWithObject:true}));
 console.log(info);
 const final=svg.replace('0 0 1280 720',[-info.trimOffsetLeft-1,-info.trimOffsetTop-1,info.width+2,info.height+2].join(' ')).replace(' width="1280" height="720"','');
 fs.writeFileSync('ProteaSquarespace/deploy/protea8.svg',final);
 await sharp(data).resize(480).png().toFile('dist41/protea-logo8.png');
})();
