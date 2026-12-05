import {chromium,expect} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:1000}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:5173',{waitUntil:'networkidle'});
  await expect(page.locator('[data-slide]')).toHaveCount(8);
  await page.locator('[data-slider-pause]').click();
  for(let i=0;i<8;i++){
   await page.locator(`[data-slide-to="${i}"]`).click();
   await expect(page.locator(`[data-slide="${i}"]`)).toHaveClass(/is-active/);
   expect(await page.locator(`[data-slide="${i}"] img`).evaluate(img=>img.complete&&img.naturalWidth>0)).toBeTruthy();
  }
  await page.locator('[data-slide-to="0"]').click();
  await expect(page.locator('[data-slide="0"]')).toHaveClass(/is-active/);
  await page.waitForTimeout(3200);
  await expect(page.locator('[data-slide="0"]')).toHaveClass(/is-active/);
  await page.screenshot({path:`artifacts/real-photography/slider-${width}.png`});
  await page.locator('[data-slider-pause]').click();
  await page.waitForTimeout(3100);
  await expect(page.locator('[data-slide="1"]')).toHaveClass(/is-active/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await page.selectOption('#language','en');
  await expect(page.locator('[data-slide]')).toHaveCount(8);
  await page.waitForTimeout(3100);
  await expect(page.locator('[data-slide="1"]')).toHaveClass(/is-active/);
  const paths=await page.locator('main picture img').evaluateAll(imgs=>imgs.map(img=>img.getAttribute('src')));expect(new Set(paths).size).toBe(paths.length);expect(paths.length).toBeGreaterThan(8);expect(errors).toEqual([]);
  console.log(width,'8 images decoded, 3-second autoplay, pause, controls, language reset, no overflow/errors: PASS');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('.hero-slider')).toHaveAttribute('data-paused','true');
  await page.close();
 }
}finally{await browser.close()}
