import fs from 'node:fs/promises';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const im=await loadImage("C:\\Users\\Admin\\.codex\\generated_images\\01a24225-8daf-7a61-9c7d-a78c0d0af587\\exec-381c7503-6f23-4093-bbda-014bfae660d8.png");
for(const w of [640,1280,1920]){const c=createCanvas(w,Math.round(w*im.height/im.width));c.getContext('2d').drawImage(im,0,0,c.width,c.height);await fs.writeFile(`public/assets/premium/creator-recording-new-${w}.webp`,c.toBuffer('image/webp',88));}
