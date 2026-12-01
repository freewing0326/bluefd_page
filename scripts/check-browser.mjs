import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const base = process.env.TEST_URL || 'http://localhost:3000';
const browser = await chromium.launch({ headless:true });
const page = await browser.newPage({acceptDownloads:true});
const errors=[];const results=[];let expecting404=false;
page.on('pageerror', e=>errors.push(e.message));
page.on('console', msg=>{if(msg.type()==='error' && !(expecting404 && msg.text().includes('404 (Not Found)')))errors.push(msg.text());});
await mkdir('test-results',{recursive:true});
const baseline=JSON.parse(await readFile('test-results/meta-before/baseline.json','utf8'));
function record(test, details){results.push({test,status:'passed',details});console.log(`PASS ${test}`);}
async function checkOverflow(label){
 const dimensions=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('main *,header *,footer *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left < -2)&&getComputedStyle(e).position!=='absolute'&&getComputedStyle(e).position!=='fixed'}).slice(0,8).map(e=>e.className)}));
 assert.ok(dimensions.scroll<=dimensions.width+1,`${label}: horizontal overflow ${JSON.stringify(dimensions)}`);
 return dimensions;
}
try{
 for(const width of [1920,1280,768,390,360]){
  await page.setViewportSize({width,height:1000});
  await page.goto(base,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  await checkOverflow(`Home ${width}`);
  await page.locator('.footer .brand-image').scrollIntoViewIfNeeded();await page.locator('.brand-image').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  const logos=await page.locator('.brand-image').evaluateAll(images=>images.map(image=>{const rect=image.getBoundingClientRect();const parent=image.parentElement.getBoundingClientRect();const style=getComputedStyle(image);return {loaded:image.complete&&image.naturalWidth===986&&image.naturalHeight===202,fit:style.objectFit,ratio:rect.width/rect.height,visible:rect.width>0&&rect.height>0&&rect.left>=parent.left-1&&rect.right<=parent.right+1&&rect.top>=parent.top-1&&rect.bottom<=parent.bottom+1};}));
  assert.equal(logos.length,2);for(const logo of logos){assert.equal(logo.loaded,true);assert.equal(logo.fit,'contain');assert.ok(Math.abs(logo.ratio-986/202)<0.02);assert.equal(logo.visible,true);}
  assert.ok((await page.title()).includes('BLUEFIELD'));assert.ok(!/NEXORA|넥소라|가상 브랜드/.test(await page.locator('body').innerText()));

  const state=await page.evaluate(()=>({html:document.querySelector('main').outerHTML,
   layout:[...document.querySelectorAll('.about-intro,.values-grid,.services-grid,.metrics,.project-grid,.sector-list,.insight-row,.cta-inner,.footer-grid')].map(e=>{const s=getComputedStyle(e);return {class:e.className,display:s.display,columns:s.gridTemplateColumns.split(' ').length,direction:s.flexDirection}}),
   motion:[...document.querySelectorAll('.button,.service-card,.project-image img')].map(e=>{const s=getComputedStyle(e);return {class:e.className,duration:s.transitionDuration,property:s.transitionProperty}}),
   colors:{cta:getComputedStyle(document.querySelector('.hero .button')).backgroundColor,ctaText:getComputedStyle(document.querySelector('.hero .button')).color,footer:getComputedStyle(document.querySelector('.footer')).backgroundColor},
   images:[...document.images].map(i=>({src:i.getAttribute('alt'),loaded:i.complete&&i.naturalWidth>0})),
   sections:[...document.querySelectorAll('main>section')].map(s=>s.id||s.className)
  }));
  const original=baseline.find(x=>x.width===width);
  assert.equal(state.html,original.html.replaceAll('NEXORA','BLUEFIELD').replaceAll('넥소라','블루필드'),`Main DOM changed at ${width}`);
  assert.deepEqual(state.layout,original.layout,`Layout changed at ${width}`);
  assert.deepEqual(state.motion,original.motion,`Motion changed at ${width}`);
  assert.equal(state.colors.cta,'rgb(0, 0, 0)');assert.equal(state.colors.ctaText,'rgb(255, 255, 255)');assert.equal(state.colors.footer,'rgb(255, 255, 255)');
  // Load lower-page lazy images before the full-page capture.
  await page.locator('.footer').scrollIntoViewIfNeeded();await page.waitForTimeout(350);
  await page.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));window.scrollTo({top:0,behavior:'instant'});});
  await page.screenshot({path:`test-results/home-${width}.png`,fullPage:true});
  await page.screenshot({path:`test-results/hero-${width}.png`});
  await page.getByRole('button',{name:'공공',exact:true}).click();assert.equal(await page.locator('.project-card').count(),1);assert.ok(await page.locator('.project-card').getAttribute('href')==='/projects/public-digital');
  await page.getByRole('button',{name:'민간',exact:true}).click();assert.equal(await page.locator('.project-card').count(),1);
  await page.getByRole('button',{name:'전체',exact:true}).click();assert.equal(await page.locator('.project-card').count(),2);
  const firstSector=await page.locator('.sector strong').first().textContent();await page.getByRole('button',{name:'다음 협업 분야'}).click();assert.notEqual(await page.locator('.sector strong').first().textContent(),firstSector);await page.getByRole('button',{name:'이전 협업 분야'}).click();assert.equal(await page.locator('.sector strong').first().textContent(),firstSector);
  if(width<=760){await page.getByRole('button',{name:'메뉴 열기'}).click();assert.equal(await page.getByRole('button',{name:'메뉴 닫기'}).getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('#mobile-nav').count(),0);await page.getByRole('button',{name:'메뉴 열기'}).click();await page.locator('#mobile-nav').getByRole('link',{name:'사업영역'}).click();assert.equal(await page.locator('#mobile-nav').count(),0);await page.waitForURL('**/#services');}
  record(`Home + preserved DOM/layout/motion + filters/menu, ${width}px`,state.colors);
  await page.locator('.hero .button').click();await page.waitForURL('**/contact');await page.waitForLoadState('networkidle');await checkOverflow(`Contact ${width}`);
  await page.getByRole('button',{name:'문의 초안 작성',exact:true}).click();assert.equal(await page.locator('.form-status').count(),0);
  await page.getByLabel('이름',{exact:false}).fill('테스트 담당자');await page.getByLabel('연락처',{exact:false}).fill('invalid');
  assert.equal(await page.locator('input[name=contact]').evaluate(e=>e.checkValidity()),false);
  await page.getByLabel('연락처',{exact:false}).fill('contact@example.com');assert.equal(await page.locator('input[name=contact]').evaluate(e=>e.checkValidity()),true);await page.getByLabel('연락처',{exact:false}).fill('010-1234-5678');
  assert.equal(await page.locator('input[name=contact]').evaluate(e=>e.checkValidity()),true);
  await page.getByLabel('프로젝트 종류',{exact:false}).selectOption({label:'IT 전략 · 정보화 컨설팅'});await page.getByLabel('예산 범위',{exact:false}).selectOption({label:'협의 필요'});await page.locator('input[name=consent]').check();
  await page.getByRole('button',{name:'문의 초안 작성',exact:true}).click();await page.getByText('문의 초안이 준비되었습니다.',{exact:true}).waitFor();
  const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'초안 내려받기'}).click()]);
  await download.saveAs(`test-results/draft-${width}.txt`);const draft=await readFile(`test-results/draft-${width}.txt`,'utf8');assert.ok(draft.includes('테스트 담당자')&&draft.includes('전송되지 않았습니다'));
  await checkOverflow(`Contact success ${width}`);await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(100);await page.screenshot({path:`test-results/contact-${width}.png`,fullPage:true});
  record(`Contact validation, consent, local draft + download, ${width}px`);
 }
 const routes=['/about','/privacy','/services/it-strategy','/services/digital-transformation','/services/data-ai','/services/system-cloud','/projects/public-digital','/projects/enterprise-data','/insights/isp-start','/insights/ai-readiness','/insights/cloud-roadmap'];
 for(const width of [1920,1280,768,390,360]){
  await page.setViewportSize({width,height:1000});
  for(const route of routes){const response=await page.goto(base+route,{waitUntil:'networkidle'});assert.equal(response.status(),200,route);await checkOverflow(`${route} ${width}`);assert.equal(await page.locator('h1').count(),1);}
  record(`11 detail routes: status, heading, overflow, ${width}px`);
 }
 expecting404=true;const response=await page.goto(base+'/does-not-exist',{waitUntil:'domcontentloaded'});assert.equal(response.status(),404);await page.getByRole('link',{name:'홈으로 돌아가기'}).click();await page.waitForURL(base+'/');expecting404=false;record('404 recovery');
 assert.equal(errors.length,0,JSON.stringify(errors));record('No browser console or runtime errors');
 await writeFile('test-results/report.json',JSON.stringify({testedAt:new Date().toISOString(),base,results,errors},null,2));
 console.log(`ALL ${results.length} CHECK GROUPS PASSED`);
}finally{await browser.close();}
