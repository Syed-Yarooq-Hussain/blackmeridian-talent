import fs from 'node:fs/promises';
import {loadImage,createCanvas} from '@napi-rs/canvas';
import {premiumCopy} from '../ui/copy.js';
const image=await loadImage('public/assets/creator-campaign.png');
for(const w of [640,1280,1920]){const canvas=createCanvas(w,Math.round(w*image.height/image.width));canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);await fs.writeFile(`public/assets/premium/creator-editorial-${w}.webp`,canvas.toBuffer('image/webp'));}
let home=await fs.readFile('ui/reference-home.js','utf8');
home=home.replace("picture('creator-product',{alt:t.creatorCaption2", "picture('creator-editorial',{alt:''").replace("picture('creator-podcast',{alt:t.creatorCaption3", "picture('campaign-studio',{alt:t.studioAlt");
home=home.replace('<div class="sport-disciplines"><span>${text(\'running\')}</span><span>${text(\'football\')}</span><span>${text(\'boxing\')}</span></div>','');
await fs.writeFile('ui/reference-home.js',home);
let services=await fs.readFile('ui/services.js','utf8');await fs.writeFile('ui/services.js',services.replace("'creator-podcast'","'creator-recording'"));
premiumCopy.de.sportLead='Sportmanagement für alle Sportarten. Wir organisieren die kommerzielle Seite deiner Karriere – abgestimmt auf deine Disziplin, deine Ziele und deinen Wettkampfkalender.';
premiumCopy.en.sportLead='Management across all sports. We organise the commercial side of your career around your discipline, goals and competition calendar.';
for(const lang of ['de','en']){const path=`public/locales/${lang}.json`;const data=JSON.parse(await fs.readFile(path,'utf8'));data.sportLead=premiumCopy[lang].sportLead;await fs.writeFile(path,JSON.stringify(data,null,2)+'\n');}
await fs.writeFile('ui/copy.js','export const premiumCopy = '+JSON.stringify(premiumCopy,null,2)+';\n');
await fs.appendFile('homepage.css','\n/* Client photo correction: keep the editorial subject in the narrow frame. */\n.creator-story-details figure:first-child img{object-position:72% center}\n.service-portrait:nth-child(2) img{object-position:65% center}\n');
