import fs from 'node:fs/promises';
const root='D:/Akeem/sales/black-meridian';
await fs.mkdir(root+'/public/fonts',{recursive:true});
for(const [family,file] of [['space-grotesk','space-grotesk-latin-600-normal.woff2'],['inter','inter-latin-400-normal.woff2']]){
 await fs.copyFile(`D:/Akeem/Bau/node_modules/@fontsource/${family}/files/${file}`,`${root}/public/fonts/${file}`);
 const license=await fs.readFile(`D:/Akeem/Bau/node_modules/@fontsource/${family}/LICENSE`,'utf8');await fs.writeFile(`${root}/public/fonts/${family}-LICENSE.txt`,license);
}
await fs.copyFile('artifacts/sales-bau-direction.css',root+'/app/sales-color-direction.css');
console.log('Bau visual language installed; Sales content and components retained.');
