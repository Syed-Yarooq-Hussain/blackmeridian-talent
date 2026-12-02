import fs from 'node:fs/promises';
const p='scripts/qa.mjs';let s=await fs.readFile(p,'utf8');
const start=s.indexOf(' for(let n=1;n<=4;n++){');const end=s.indexOf(" await page.locator('[data-format=\"2\"]').click();",start);
if(start<0||end<0)throw Error('QA anchors missing');
s=s.slice(0,start)+` for(let n=1;n<=4;n++){
  const trigger=page.locator('[data-service-detail="'+n+'"]');await trigger.click();await expect(page.locator('dialog')).toBeVisible();await expect(page.locator('.service-dialog li')).toHaveCount(3);
  const title=await page.locator('#service-dialog-title').innerText();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();await trigger.click();
  await page.locator('.service-dialog [data-form]').click();await expect(page.locator('dialog')).toBeHidden();await expect(page.locator('[name=service]')).toHaveValue(title);
  await expect(page.locator('[data-tab='+ (n<3?'talent':'business')+']')).toHaveAttribute('aria-pressed','true');
 }
 await page.locator('.partnership-formats summary').click();
`+s.slice(end);
s=s.replace("'service index and image state','keyboard index navigation'","'four service detail dialogs','keyboard dialog dismissal and focus return'");
s=s.replace("['sport','creators','services','brands','contact']", "['about','sport','creators','services','brands','contact']");
await fs.writeFile(p,s);
