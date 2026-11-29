import fs from 'node:fs/promises';
import {loadImage,createCanvas} from '@napi-rs/canvas';
await fs.mkdir('public/assets/premium',{recursive:true});
const names=['hero-athlete','creator-recording','creator-product','creator-podcast','athletics','football','boxing'];
for(const name of names){const path=['athletics','football','boxing'].includes(name)?`public/assets/${name}.jpg`:`public/assets/premium/${name}.jpg`;try{await fs.access(path)}catch{console.log(name,'not downloaded yet');continue}const img=await loadImage(path);for(const width of [640,1280,1920]){const h=Math.round(width*img.height/img.width),c=createCanvas(width,h);c.getContext('2d').drawImage(img,0,0,width,h);const buf=c.toBuffer('image/webp',82);await fs.writeFile(`public/assets/premium/${name}-${width}.webp`,buf);console.log(name,width,Math.round(buf.length/1024)+' KB');}}
