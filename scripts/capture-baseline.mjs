import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const browser=await chromium.launch({headless:true});
const page=await browser.newPage();
await mkdir('test-results',{recursive:true});
const baseline=[];
for(const width of [1920,1280,768,390,360]){
 await page.setViewportSize({width,height:1000});
 await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 const snapshot=await page.evaluate(()=>({
  html:document.querySelector('main').outerHTML,
  layout:[...document.querySelectorAll('.about-intro,.values-grid,.services-grid,.metrics,.project-grid,.sector-list,.insight-row,.cta-inner,.footer-grid')].map(e=>{const s=getComputedStyle(e);return {class:e.className,display:s.display,columns:s.gridTemplateColumns.split(' ').length,direction:s.flexDirection}}),
  motion:[...document.querySelectorAll('.button,.service-card,.project-image img')].map(e=>{const s=getComputedStyle(e);return {class:e.className,duration:s.transitionDuration,property:s.transitionProperty}})
 }));
 baseline.push({width,...snapshot});
 if(width===1920||width===390)await page.screenshot({path:`test-results/before-${width}.png`,fullPage:true});
}
await writeFile('test-results/baseline.json',JSON.stringify(baseline,null,2));
console.log('Baseline saved at all five viewport widths.');
await browser.close();
