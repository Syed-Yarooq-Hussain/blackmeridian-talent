import fs from 'node:fs/promises';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const im=await loadImage("C:\\Users\\Admin\\.codex\\generated_images\\01a24225-8daf-7a61-9c7d-a78c0d0af587\\exec-2bd01aff-f895-4324-868e-5788fbf3cdf3.png");
for(const w of [640,1280,1920]){const c=createCanvas(w,Math.round(w*im.height/im.width));c.getContext('2d').drawImage(im,0,0,c.width,c.height);await fs.writeFile(`public/assets/premium/brand-planning-${w}.webp`,c.toBuffer('image/webp',88));}
const p='ui/reference-home.js';let s=await fs.readFile(p,'utf8');s=s.replace("picture('brand-campaign',{alt:'Photographer and model collaborating on a fashion campaign'","picture('brand-planning',{alt:'Talent selection and campaign planning with contact sheets, a calendar and a laptop'");await fs.writeFile(p,s);
await fs.writeFile('public/assets/premium/brand-planning-provenance.json',JSON.stringify({file:'brand-planning-1280.webp',origin:'AI-generated editorial illustration, OpenAI, 2026-12-09',representation:'Fictional campaign planning scene, not an actual agency campaign or represented talent.'},null,2)+'\n');
const sourcesPath='public/assets/premium/sources.json';const sources=JSON.parse(await fs.readFile(sourcesPath,'utf8')).filter(x=>x.name!=='brand-campaign');await fs.writeFile(sourcesPath,JSON.stringify(sources,null,2)+'\n');
