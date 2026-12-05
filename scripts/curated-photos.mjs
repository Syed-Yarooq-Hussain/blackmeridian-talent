import fs from 'node:fs/promises';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const photos=[
 ['cover-football',37926440,'Franco Monsalvo','soccer-players-training-outdoors-on-green-field'],
 ['cover-basketball',6777240,'cottonbro studio','person-holding-a-basketball'],
 ['cover-tennis',10470897,'Alejandra D','man-swinging-his-tennis-racket'],
 ['cover-swimming',35438623,'david hou','competitive-swimmers-racing-in-indoor-pool'],
 ['cover-cycling',37553949,'Guillaume Boulanger','cyclist-racing-on-open-road-in-urban-marathon'],
 ['cover-podcast',11901222,'dlxmedia.hu','studio-set-for-the-recording-of-a-podcast'],
 ['cover-fashion',7779214,'Ron Lach','women-inside-a-studio-photo-shooting'],
 ['cover-team',6764619,'cottonbro studio','basketball-player-talking-to-teammates'],
 ['cover-portrait',32542441,'Bastian Riccardi','focused-female-tennis-player-with-racket'],
 ['cover-location',16029799,'Matheus Bertelli','fashion-photo-shoot'],
 ['cover-styling',37130823,'Luisa Ganatios','fashion-shoot-with-model-and-stylists'],
 ['cover-training',35779796,'Franco Monsalvo','two-soccer-players-training-on-sunny-field'],
 ['service-creator',23220998,'Reza Tavakoli','man-listening-to-an-answer-on-a-podcast'],
 ['service-partnership',6764781,'cottonbro studio','basketball-players-huddling-in-the-room'],
 ['service-production',15380336,'Matheus Bertelli','photographer-working-in-model-agency'],
 ['creator-detail',18338533,'Gül Işık','model-during-fashion-shoot'],
 ['brand-campaign',36027315,'Rimiscky Tayuna','fashion-photoshoot-in-modern-studio-setting'],
];
const sources=JSON.parse(await fs.readFile('public/assets/premium/sources.json','utf8')).filter(x=>!photos.some(([name])=>name===x.name));
await fs.mkdir('artifacts/curated',{recursive:true});
for(const [name,id,author,slug] of photos){
 const response=await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1920&q=88`);if(!response.ok)throw Error(`${name}: ${response.status}`);
 const im=await loadImage(Buffer.from(await response.arrayBuffer()));
 for(const w of [640,1280,1920]){const c=createCanvas(w,Math.round(w*im.height/im.width));c.getContext('2d').drawImage(im,0,0,c.width,c.height);await fs.writeFile(`public/assets/premium/${name}-${w}.webp`,c.toBuffer('image/webp',85));}
 sources.push({name,author,file:`/assets/premium/${name}-1280.webp`,url:`https://www.pexels.com/photo/${slug}-${id}/`,license:'https://www.pexels.com/license/',representation:'Illustrative stock photograph; not represented talent or a commissioned agency campaign.'});console.log(name);
}
await fs.writeFile('public/assets/premium/sources.json',JSON.stringify(sources,null,2)+'\n');
const sheet=createCanvas(1200,Math.ceil(photos.length/4)*230),ctx=sheet.getContext('2d');ctx.fillStyle='#111';ctx.fillRect(0,0,sheet.width,sheet.height);
for(let i=0;i<photos.length;i++){const name=photos[i][0],im=await loadImage(`public/assets/premium/${name}-640.webp`),x=i%4*300,y=Math.floor(i/4)*230,r=Math.min(295/im.width,200/im.height);ctx.drawImage(im,x,y,im.width*r,im.height*r);ctx.fillStyle='#fff';ctx.font='14px sans-serif';ctx.fillText(name,x+5,y+220);}
await fs.writeFile('artifacts/curated/contact-sheet.jpg',sheet.toBuffer('image/jpeg'));
