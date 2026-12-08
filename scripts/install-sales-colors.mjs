import fs from 'node:fs/promises';
const root='D:/Akeem/sales/black-meridian/app';
await fs.copyFile('artifacts/sales-color-direction.css',root+'/sales-color-direction.css');
const path=root+'/[[...path]]/layout.tsx';
let text=await fs.readFile(path,'utf8');
if(!text.includes("../sales-color-direction.css"))text=text.replace("import '../flagship.css';","import '../flagship.css';\nimport '../sales-color-direction.css';");
await fs.writeFile(path,text);
