import fs from 'node:fs/promises';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {referenceCopy} from '../ui/reference-copy.js';
const im=await loadImage("C:\\Users\\Admin\\.codex\\generated_images\\01a24225-8daf-7a61-9c7d-a78c0d0af587\\exec-b31722a9-92e6-4efb-8da5-ffb70bd7ce9e.png");
for(const w of [640,1280,1920]){const c=createCanvas(w,Math.round(w*im.height/im.width));c.getContext('2d').drawImage(im,0,0,c.width,c.height);await fs.writeFile(`public/assets/premium/sport-triptych-${w}.webp`,c.toBuffer('image/webp',88));}
const p='ui/reference-home.js';let s=await fs.readFile(p,'utf8');s=s.replace("picture('sports-montage'","picture('sport-triptych'");await fs.writeFile(p,s);
referenceCopy.de.sportsMontageAlt='Illustrative Sportszenen: Fußball, Basketball und Tennis in drei Bildfeldern.';
referenceCopy.en.sportsMontageAlt='Illustrative sports scenes: football, basketball and tennis in three panels.';
await fs.writeFile('ui/reference-copy.js','export const referenceCopy = '+JSON.stringify(referenceCopy,null,2)+';\n');
await fs.writeFile('public/assets/premium/sport-triptych-provenance.json',JSON.stringify({file:'sport-triptych-1280.webp',origin:'AI-generated editorial illustration, OpenAI, 2026-12-07',representation:'Fictional athletes illustrating multiple sports, not represented talents.'},null,2)+'\n');
const sourcesPath='public/assets/premium/sources.json';const sources=JSON.parse(await fs.readFile(sourcesPath,'utf8')).filter(x=>x.name!=='sports-montage');await fs.writeFile(sourcesPath,JSON.stringify(sources,null,2)+'\n');
