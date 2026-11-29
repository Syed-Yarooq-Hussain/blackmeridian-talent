import {chromium} from '@playwright/test';
const b=await chromium.launch({channel:'chrome',headless:true}); const p=await b.newPage({viewport:{width:1440,height:1000}});
for(const [name,url] of [['agm','https://www.agm-digital.de/projekte'],['hunt','https://www.aaronhunt.de']]){await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2000);await p.screenshot({path:`artifacts/reference-${name}.png`,fullPage:false}); console.log(name,await p.title());}await b.close();
