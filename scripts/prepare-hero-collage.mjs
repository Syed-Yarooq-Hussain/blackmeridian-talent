import {loadImage,createCanvas} from '@napi-rs/canvas';
import {writeFile} from 'node:fs/promises';
const img=await loadImage('public/assets/premium/hero-collage.png');
for(const width of [640,1280,1920]){const c=createCanvas(width,Math.round(width*img.height/img.width));c.getContext('2d').drawImage(img,0,0,c.width,c.height);await writeFile(`public/assets/premium/hero-collage-${width}.webp`,c.toBuffer('image/webp',88));}
