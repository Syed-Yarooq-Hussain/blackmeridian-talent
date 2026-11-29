import fs from 'node:fs';
import {createRequire} from 'node:module';
process.getBuiltinModule ??= createRequire(import.meta.url);
import {DOMMatrix,ImageData,Path2D,loadImage,createCanvas} from '@napi-rs/canvas';
Object.assign(globalThis,{DOMMatrix,ImageData,Path2D});
const {getDocument,OPS}=await import('pdfjs-dist/legacy/build/pdf.mjs');
const doc=await getDocument({data:new Uint8Array(fs.readFileSync('C:/Users/Admin/Downloads/Black_Meridian_Eierschalenweiss (1).pdf')),useSystemFonts:true}).promise;
const p=await doc.getPage(1),ops=await p.getOperatorList();const colors=[];for(let i=0;i<ops.fnArray.length;i++)if([OPS.setFillRGBColor,OPS.setStrokeRGBColor].includes(ops.fnArray[i]))colors.push(ops.argsArray[i]);console.log('PDF colors',JSON.stringify(colors).slice(0,2000));
const im=await loadImage('brand-1.png'),c=createCanvas(im.width,im.height),ctx=c.getContext('2d');ctx.drawImage(im,0,0);const d=ctx.getImageData(0,0,im.width,im.height).data;let best=1e9,rgb;for(let i=0;i<d.length;i+=4){const n=(d[i]-75)**2+(d[i+1]-16)**2+(d[i+2]-36)**2;if(n<best){best=n;rgb=[d[i],d[i+1],d[i+2]];}}console.log('Closest original-asset pixel to approved #4b1024:',rgb,'squared distance:',best);
