import fs from 'node:fs/promises';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const photos=[['race',5961800,'RUN 4 FFWPU','athletes-running-on-a-track'],['camera-detail',5274483,'cottonbro studio','close-up-of-a-camera'],['creative-work',3584999,'cottonbro studio','person-holding-and-looking-photo-film-at-the-table-with-macbook-pro'],['film-camera',2773496,'cottonbro studio','mechanical-device']];
const sources=JSON.parse(await fs.readFile('public/assets/premium/sources.json','utf8')).filter(x=>!photos.some(([name])=>name===x.name));
for(const [name,id,author,slug] of photos){
 const url=`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1920&q=85`;
 const response=await fetch(url);if(!response.ok)throw Error(`${name}: ${response.status}`);
 const photo=await loadImage(Buffer.from(await response.arrayBuffer()));
 for(const w of [640,1280,1920]){const c=createCanvas(w,Math.round(w*photo.height/photo.width));c.getContext('2d').drawImage(photo,0,0,c.width,c.height);await fs.writeFile(`public/assets/premium/${name}-${w}.webp`,c.toBuffer('image/webp',85));}
 sources.push({name,author,file:`/assets/premium/${name}-1280.webp`,url:`https://www.pexels.com/photo/${slug}-${id}/`,license:'https://www.pexels.com/license/',representation:'Illustrative stock photograph; not represented talent or an agency campaign.'});console.log(name);
}
await fs.writeFile('public/assets/premium/sources.json',JSON.stringify(sources,null,2)+'\n');
