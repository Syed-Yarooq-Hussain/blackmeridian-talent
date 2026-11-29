import {chromium,expect} from '@playwright/test';
import fs from 'node:fs/promises';
const base=process.env.QA_URL||'http://127.0.0.1:5173';
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({reducedMotion:'reduce'}),page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await fs.mkdir('artifacts/after',{recursive:true});
async function ready(p=page,lang='de'){await p.goto(`${base}/?lang=${lang}`);await p.locator('h1').waitFor();await p.evaluate(()=>document.fonts.ready)}
try{
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:1000});await ready();
  await expect(page.locator('h1')).toHaveAttribute('aria-label','Where Talent Meets Direction');
  await expect(page.locator('#talents')).toBeHidden();
  for(const img of await page.locator('main img:visible').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`artifacts/after/home-${width}.png`,fullPage:true});await page.screenshot({path:`artifacts/after/hero-${width}.png`});
  await page.locator('[data-scene-select=creators]').click();await expect(page.locator('[data-scene=creators]')).toHaveAttribute('aria-hidden','false');await page.screenshot({path:`artifacts/after/hero-creators-${width}.png`});
  for(const id of ['sport','creators','services','brands','contact']){await page.locator('#'+id).scrollIntoViewIfNeeded();await page.locator('#'+id).screenshot({path:`artifacts/after/${id}-${width}.png`});}
  if(width===390){await page.evaluate(()=>scrollTo(0,0));await page.locator('.menu span').click();await expect(page.locator('.menu')).toHaveAttribute('aria-expanded','true');await page.locator('nav a[href="#services"]').click();await expect(page.locator('.menu')).toHaveAttribute('aria-expanded','false');}
 }
 for(let n=1;n<=4;n++){
  await page.locator(`[data-service-select="${n}"]`).click();await expect(page.locator(`#service-panel-${n}`)).toBeVisible();
  await expect(page.locator('.service-trigger[aria-expanded=true]')).toHaveCount(1);
  await expect(page.locator(`[data-service-image="${n}"]`)).toHaveClass(/is-active/);
  await page.locator(`#service-panel-${n} [data-form]`).click();await expect(page.locator('[name=service]')).toHaveValue(await page.locator(`#service-${n}>span`).nth(1).innerText());
  await expect(page.locator('[data-tab='+ (n<3?'talent':'business')+']')).toHaveAttribute('aria-pressed','true');
 }
 await page.locator('[data-service-select="1"]').focus();await page.keyboard.press('ArrowDown');await expect(page.locator('[data-service-select="2"]')).toBeFocused();await expect(page.locator('#service-panel-2')).toBeVisible();
 await page.locator('[data-format="2"]').click();await expect(page.locator('[name=format]')).toHaveValue('Produktlaunch');
 await page.locator('[name=name]').fill('QA Test');await page.locator('[name=email]').fill('qa@example.com');await page.locator('[name=project]').fill('Browser-only test; no external delivery');
 await page.locator('[type=submit]').click();await expect(page.locator('.form-status')).toBeEmpty();
 await page.locator('[name=consent]').check();await page.locator('[type=submit]').click();await expect(page.locator('.form-status')).toContainText('nicht gesendet');
 await page.locator('[data-modal=credits]').click();await expect(page.locator('dialog')).toBeVisible();expect(await page.locator('#dialog-content a').count()).toBeGreaterThanOrEqual(8);await page.keyboard.press('Escape');await expect(page.locator('dialog')).toBeHidden();
 for(const lang of ['de','en','tr','pl','ro','sq','es','fr','el','uk','bg','it']){await page.setViewportSize({width:390,height:1000});await ready(page,lang);await expect(page.locator('html')).toHaveAttribute('lang',lang);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' overflow').toBeTruthy();await expect(page.locator('body')).not.toContainText('undefined');const data=JSON.parse(await fs.readFile(`public/locales/${lang}.json`,'utf8'));expect(Array.isArray(data.serviceList1),lang+' service labels').toBeTruthy();console.log(lang,'responsive copy passed');}
 await page.locator('#language').selectOption('en');await expect(page.locator('html')).toHaveAttribute('lang','en');await page.reload();await expect(page.locator('html')).toHaveAttribute('lang','en');
 // Exercise existing roster editing/schema contract using an in-memory fixture only.
 const mock=await browser.newContext({reducedMotion:'reduce'});let payload,attempts=0,fail=false;
 await mock.route('**/talents.json',route=>route.fulfill({json:{talents:[{id:'qa-athlete',name:'QA Athlete Fixture',published:true,category:'sport',discipline:'QA sport',photo:'',bio:'Browser fixture only',details:'No real achievements claimed'},{id:'qa-creator',name:'QA Creator Fixture',published:true,category:'creators',discipline:'QA content',photo:'',bio:'Browser fixture only',details:'QA channels'},{id:'qa-draft',name:'Unpublished fixture',published:false,category:'sport'}]}}));
 await mock.route('**/config.json',route=>route.fulfill({json:{formEndpoint:'/qa-inquiry',managementEmail:''}}));
 await mock.route('**/qa-inquiry',route=>{attempts++;payload=route.request().postDataJSON();return route.fulfill({status:fail?503:200,json:{ok:!fail}})});
 const p=await mock.newPage();await ready(p);await expect(p.locator('#talents')).toBeHidden();await p.locator('#talents').evaluate(el=>el.hidden=false);
 await expect(p.locator('[data-profile]')).toHaveCount(2);await expect(p.locator('#roster')).not.toContainText('Unpublished fixture');
 await p.locator('[data-filter=creators]').click();await expect(p.locator('[data-profile]')).toHaveCount(1);await p.locator('[data-profile=qa-creator]').click();await expect(p.locator('dialog')).toContainText('QA Creator Fixture');await p.locator('#request-profile').click();await expect(p.locator('[name=selectedTalent]')).toHaveValue('QA Creator Fixture');
 await p.locator('[name=name]').fill('QA Test');await p.locator('[name=email]').fill('qa@example.com');await p.locator('[name=project]').fill('Local test fixture');await p.locator('[name=consent]').check();fail=true;await p.locator('[type=submit]').click();await expect(p.locator('.form-status')).toContainText('nicht gesendet');expect(attempts).toBe(1);await expect(p.locator('[type=submit]')).toBeEnabled();fail=false;await p.locator('[type=submit]').click();await expect(p.locator('.form-status')).toContainText('übermittelt');expect(payload.selectedTalent).toBe('QA Creator Fixture');expect(payload.formType).toBe('business');expect(payload.consent).toBe('on');
 await p.locator('[data-tab=talent]').click();await expect(p.locator('[name=selectedTalent]')).toHaveCount(0);await p.locator('[name=name]').fill('QA Test');await p.locator('[name=email]').fill('qa@example.com');await p.locator('[name=discipline]').fill('QA');await p.locator('[name=consent]').check();await p.locator('[name=website]').evaluate(el=>el.value='spam');await p.locator('[type=submit]').click();expect(attempts).toBe(2);
 const cms=await fs.readFile('public/admin/config.yml','utf8');for(const field of ['published','category','bio','details'])expect(cms).toContain(field);expect(cms).toContain('public/talents.json');
 await mock.close();expect(errors).toEqual([]);
 await fs.writeFile('artifacts/after/qa-results.json',JSON.stringify({responsive:[390,768,1440],languages:12,checks:['scene switching','service index and image state','keyboard index navigation','service-specific inquiry','format inquiry','consent validation','unconfigured endpoint','error and success mocked delivery','published roster filtering','individual talent request','honeypot','credits','locale persistence'],externalSubmissions:0,cmsAuthenticated:false,productionDeployed:false},null,2));
 console.log('Responsive screenshots, 12 locales, services, forms, private roster fixture and inquiry contracts passed.');
}finally{await browser.close()}
