import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({headless:true}); const p=await b.newPage();
for(const width of [1920,1280,768,390,360]){
 await p.setViewportSize({width,height:900}); await p.goto('http://localhost:3000',{waitUntil:'networkidle'}); await p.screenshot({path:`test-results/revised-${width}.png`,fullPage:true});
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.equal(await p.locator('.service-card').count(),4); assert.equal(await p.locator('.project-card').count(),3);
 await p.getByRole('button',{name:'ISP',exact:true}).click(); assert.equal(await p.locator('.project-card').count(),1);
 await p.getByRole('button',{name:'ISMP',exact:true}).click(); assert.equal(await p.locator('.project-card').count(),2);
 if(width<=760){await p.getByRole('button',{name:'메뉴 열기'}).click(); assert.ok(await p.locator('#mobile-nav').isVisible()); await p.keyboard.press('Escape');}
 for(const href of ['/about','/services/isp','/services/ismp','/services/bpr','/services/ea-management','/projects/national-park-ismp','/projects/kised-ismp','/projects/mbris-isp','/contact']){const res=await p.goto('http://localhost:3000'+href);assert.equal(res.status(),200);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
 await p.getByLabel('이름',{exact:false}).fill('테스트');await p.getByLabel('연락처',{exact:false}).fill('010-1234-5678');await p.getByLabel('프로젝트 종류',{exact:false}).selectOption({label:'정보화 전략계획 · ISP'});await p.getByLabel('예산 범위',{exact:false}).selectOption({label:'협의 필요'});await p.locator('[name=consent]').check();await p.getByRole('button',{name:'문의 초안 작성'}).click();assert.ok(await p.getByText('문의 초안이 준비되었습니다.').isVisible());
 console.log(`PASS ${width}: home, filters, routes, overflow, menu, form`);
}
await b.close();
