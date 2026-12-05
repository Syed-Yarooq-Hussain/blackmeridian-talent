import fs from 'node:fs/promises';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const root='D:/Akeem/sales/black-meridian';
const photo=await loadImage('artifacts/support-replacement.jpg');
for(const [width,name] of [[1440,'support-photo-v3-real-v2.webp'],[640,'support-photo-v3-mobile-real-v2.webp']]){const canvas=createCanvas(width,Math.round(width*photo.height/photo.width));canvas.getContext('2d').drawImage(photo,0,0,canvas.width,canvas.height);await fs.writeFile(`${root}/public/images/${name}`,canvas.toBuffer('image/webp',88));}
const component=`${root}/components/ServicePhoto.tsx`;
const source=await fs.readFile(component,'utf8');
if(!source.includes("name:'support'"))throw Error('Expected support mapping not found');
await fs.writeFile(component,source.replace("name:'support'","name:'support-photo-v3'"));
await fs.appendFile(`${root}/public/images/photo-credits.md`,'\n\n## Customer Support replacement — 5 December 2026\nCurrent support-photo-v3 desktop/mobile assets: MART PRODUCTION, https://www.pexels.com/photo/photo-of-a-woman-in-a-white-shirt-holding-the-microphone-on-her-headset-7709208/ . Pexels License: https://www.pexels.com/license/ . Illustrative real stock photograph; not an agency employee. Replaces support-real-v2 in the service mapping.\n');
console.log('Support mapping and both responsive images updated.');
