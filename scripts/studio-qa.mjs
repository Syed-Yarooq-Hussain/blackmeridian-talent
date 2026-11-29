import {chromium,expect} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto('http://127.0.0.1:5173/?lang=de');await page.locator('h1').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1500);
 await expect(page.locator('.type-mask>span').first()).toHaveCSS('opacity','1');
 await page.locator('[data-scene-select=creators]').click();await expect(page.locator('[data-scene=creators]')).toHaveCSS('opacity','1');
 await page.locator('#services').scrollIntoViewIfNeeded();await page.locator('[data-service-select="4"]').click();await page.locator('[data-service-select="2"]').click();await expect(page.locator('#service-panel-2')).toBeVisible();await expect(page.locator('#service-panel-4')).toBeHidden();
 await page.locator('#contact').scrollIntoViewIfNeeded();await expect(page.locator('#contact [data-reveal]').first()).toHaveCSS('opacity','1');
 await page.locator('#language').selectOption('en');await expect(page.locator('html')).toHaveAttribute('lang','en');await page.waitForTimeout(1400);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('.type-mask>span').first()).toHaveCSS('opacity','1');
 for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:5173/?lang=de');await page.locator('h1').waitFor();await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();}
 await page.setViewportSize({width:390,height:844});await page.locator('.menu span').click();await expect(page.locator('.menu')).toHaveAttribute('aria-expanded','true');await page.keyboard.press('Escape');await expect(page.locator('.menu')).toHaveAttribute('aria-expanded','false');await expect(page.locator('.menu')).toBeFocused();
 expect(errors).toEqual([]);console.log('GSAP reveals, scene transition, interrupted service transitions, locale cleanup, reduced motion and 320px layout passed');
}finally{await browser.close()}
