import fs from 'node:fs';import path from 'node:path';
const root='D:/Akeem/sales/black-meridian/out';const files=[];
function walk(d){for(const x of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,x.name);if(x.isDirectory())walk(p);else if(p.endsWith('.html'))files.push(p)}}walk(root);
const missing=new Set;let refs=0;
for(const f of files){for(const m of fs.readFileSync(f,'utf8').matchAll(/(?:src|href)="(\/images\/[^"?#]+)/g)){refs++;if(!fs.existsSync(path.join(root,m[1])))missing.add(m[1])}}
console.log(JSON.stringify({pages:files.length,imageReferences:refs,missing:[...missing]}));if(missing.size)process.exit(1);
