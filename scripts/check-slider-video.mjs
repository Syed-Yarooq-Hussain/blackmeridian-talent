import {chromium,expect} from '@playwright/test';
const b=await chromium.launch({channel:'chrome',headless:true});
try{for(const width of [1440,390]){
const p=await b.newPage({viewport:{width,height:1000}});await p.goto('http://127.0.0.1:5173',{waitUntil:'networkidle'});
await expect(p.locator('.hero video')).toHaveCount(1);await expect(p.locator('.hero img,.slider-dots,[data-slide]')).toHaveCount(0);
const v=p.locator('.hero video');await expect.poll(()=>v.evaluate(v=>v.currentTime)).toBeGreaterThan(.1);
await v.evaluate(v=>{v.currentTime=v.duration-.4;});await expect.poll(()=>v.evaluate(v=>v.ended)).toBe(true);
await p.waitForTimeout(3300);expect(await v.evaluate(v=>v.paused&&!v.loop&&v.currentTime>=v.duration-.1)).toBe(true);
await expect(p.locator('[data-video-toggle]')).toBeDisabled();
await p.selectOption('#language','en');await expect(p.locator('[data-video-toggle]')).toBeDisabled();
expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
console.log(width,'video-only hero, autoplay, stop at end, no replay after language change: PASS');await p.close();
}}finally{await b.close();}
