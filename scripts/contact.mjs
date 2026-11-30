import sharp from 'sharp'; import fs from 'fs';
const out=process.argv[2]; const files=fs.readdirSync(process.argv[3]||'_raw').filter(f=>f.endsWith('.jpg')).sort();
const W=760,H=520,per=4;
for(let s=0;s<files.length;s+=per){const batch=files.slice(s,s+per);
 const comps=await Promise.all(batch.map(async(f,i)=>{const buf=await sharp((process.argv[3]||'_raw')+'/'+f).resize(W,H,{fit:'contain',background:'#fff'}).toBuffer();
  const label=Buffer.from(`<svg width="${W}" height="30"><rect width="${W}" height="30" fill="black"/><text x="8" y="21" font-size="20" fill="yellow" font-family="Arial">${f}</text></svg>`);
  return [{input:buf,left:(i%2)*W,top:Math.floor(i/2)*(H+30)+30},{input:label,left:(i%2)*W,top:Math.floor(i/2)*(H+30)}]}));
 await sharp({create:{width:W*2,height:(H+30)*2,channels:3,background:'#888'}}).composite(comps.flat()).jpeg({quality:80}).toFile(`${out}/sheet-${String(s/per).padStart(2,'0')}.jpg`);}
console.log('done');
