import fs from 'node:fs/promises';
import {loadImage,createCanvas} from '@napi-rs/canvas';
for(const name of ['architecture','campaign-studio']){const img=await loadImage(`public/assets/premium/${name}.jpg`);for(const width of [640,1280,1920]){const canvas=createCanvas(width,Math.round(width*img.height/img.width));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);await fs.writeFile(`public/assets/premium/${name}-${width}.webp`,canvas.toBuffer('image/webp',85));}}
for(const width of [640,1280,1920])await fs.copyFile(`public/assets/premium/football-${width}.webp`,`public/assets/premium/sponsorship-${width}.webp`);
await fs.copyFile('public/assets/football.jpg','public/assets/premium/sponsorship.jpg');
console.log('architecture, campaign-studio, sponsorship variants ready');
