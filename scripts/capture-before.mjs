import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
await fs.mkdir('artifacts/before',{recursive:true});
const b=await chromium.launch({channel:'chrome',headless:true});const p=await b.newPage({reducedMotion:'reduce'});
for(const width of [390,768,1440]){await p.setViewportSize({width,height:1000});await p.goto('http://127.0.0.1:5173/?lang=de');await p.locator('h1').waitFor();await p.evaluate(()=>document.fonts.ready);for(const im of await p.locator('main img:visible').all()){await im.scrollIntoViewIfNeeded();await im.evaluate(el=>el.decode());}await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:`artifacts/before/home-${width}.png`,fullPage:true});await p.screenshot({path:`artifacts/before/hero-${width}.png`});}await b.close();console.log('Before screenshots captured');
