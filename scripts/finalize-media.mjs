import fs from 'node:fs';
const p='public/assets/premium/sources.json';const current=JSON.parse(fs.readFileSync(p,'utf8'));const old=JSON.parse(fs.readFileSync('public/image-sources.json','utf8')).filter(x=>['athletics','football','boxing'].includes(x.name));for(const item of old)if(!current.find(x=>x.name===item.name))current.push(item);fs.writeFileSync(p,JSON.stringify(current,null,2)+'\n');
const copy='ui/copy.js';let s=fs.readFileSync(copy,'utf8').replace('Sportlerin in Bewegung auf einer Laufbahn','Sprinter in Bewegung auf einer Laufbahn');fs.writeFileSync(copy,s);
