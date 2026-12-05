import fs from 'node:fs/promises';
import {createCanvas, loadImage} from '@napi-rs/canvas';

const photos = [
  ['hero-collage',13536517,'Gaby Lopez','Athletes at a Starting Line','athletes-at-a-starting-line'],
  ['sports-montage',30144519,'Ansey Photography','Athletes Competing in Outdoor Track Race','athletes-competing-in-outdoor-track-race'],
  ['creator-editorial',8371120,'Ron Lach','A Tattooed Woman Vlogging on Her Phone while Putting a Clip on Her Hair','a-tattooed-woman-vlogging-on-her-phone-while-putting-a-clip-on-her-hair'],
  ['campaign-studio',9834135,'cottonbro studio','A Low Angle Shot of Bearded Men Shooting a Film while Wearing Bucket Hats','a-low-angle-shot-of-bearded-men-shooting-a-film-while-wearing-bucket-hats'],
];
await fs.mkdir('artifacts/real-photography',{recursive:true});
const sources = JSON.parse(await fs.readFile('public/assets/premium/sources.json','utf8')).filter(x=>!photos.some(([name])=>name===x.name));
for (const [name,id,author,title,slug] of photos) {
  const downloadUrl=`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400&q=90`;
  const response=await fetch(downloadUrl);
  if(!response.ok) throw new Error(`${name}: ${response.status}`);
  const buffer=Buffer.from(await response.arrayBuffer());
  const photo=await loadImage(buffer);
  for(const width of [640,1280,1920]) {
    const canvas=createCanvas(width,Math.round(width*photo.height/photo.width));
    canvas.getContext('2d').drawImage(photo,0,0,canvas.width,canvas.height);
    await fs.writeFile(`public/assets/premium/${name}-${width}.webp`,canvas.toBuffer('image/webp',88));
  }
  sources.push({name,author,title,file:`/assets/premium/${name}-1280.webp`,url:`https://www.pexels.com/photo/${slug}-${id}/`,downloadUrl,license:'https://www.pexels.com/license/',licenseName:'Pexels License',checked:'2026-12-04',representation:'Illustrative stock photography; not represented talent or an agency campaign.'});
  console.log(name,photo.width,photo.height);
}
await fs.writeFile('public/assets/premium/sources.json',JSON.stringify(sources,null,2)+'\n');
await fs.writeFile('public/assets/premium/sports-montage-provenance.json',JSON.stringify({file:'sports-montage-1280.webp',origin:'Photograph by Ansey Photography / Pexels',url:sources.find(x=>x.name==='sports-montage').url,representation:'Illustrative stock photography; not represented talent.'},null,2)+'\n');
const sheet=createCanvas(1000,700),ctx=sheet.getContext('2d');
ctx.fillStyle='#111';ctx.fillRect(0,0,1000,700);
for(let i=0;i<photos.length;i++) {const name=photos[i][0],im=await loadImage(`public/assets/premium/${name}-640.webp`);const x=(i%2)*500,y=Math.floor(i/2)*350;const ratio=Math.min(490/im.width,310/im.height);ctx.drawImage(im,x,y,im.width*ratio,im.height*ratio);ctx.fillStyle='white';ctx.font='18px sans-serif';ctx.fillText(name,x+10,y+335);}
await fs.writeFile('artifacts/real-photography/contact-sheet.jpg',sheet.toBuffer('image/jpeg'));
