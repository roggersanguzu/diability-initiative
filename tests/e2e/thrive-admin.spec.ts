import {test,expect} from '@playwright/test';
import {randomUUID} from 'node:crypto';
test.use({reducedMotion:'reduce'});
test('hero editing persists and super admin controls publishing access',async({page,browser})=>{
 test.setTimeout(150000);
 const login=await page.request.post('/api/auth/login',{data:{email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD}});expect(login.status()).toBe(200);
 const previous=(await (await page.request.get('/api/admin/hero')).json()).slides;
 const previousLeadership=(await (await page.request.get('/api/admin/leadership')).json()).leaders;
 const marker='BROWSER VERIFIED HERO';const email=`thrive-check-${randomUUID()}@example.org`,password=`Verify-${randomUUID()}!`,replacement=`Reset-${randomUUID()}!`;
 const publishing=await browser.newContext();const anonymous=await browser.newContext();let created=false;
 try{
  expect((await anonymous.request.put('/api/admin/hero',{data:{slides:previous}})).status()).toBe(401);
  expect((await page.request.put('/api/admin/hero',{data:{slides:[{...previous[0],buttonHref:'javascript:alert(1)'}]}})).status()).toBe(400);
  await page.goto('/admin',{waitUntil:'domcontentloaded'});await page.locator('.studio-sidebar').getByRole('button',{name:'Hero carousel',exact:true}).click();
  await page.getByRole('textbox',{name:'Eyebrow 1',exact:true}).fill(marker);await page.getByRole('button',{name:'Save hero slides',exact:true}).click();await expect(page.getByRole('status')).toContainText('Hero slides published',{timeout:20000});
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('.studio-sidebar').getByRole('button',{name:'Hero carousel',exact:true}).click();await expect(page.getByRole('textbox',{name:'Eyebrow 1',exact:true})).toHaveValue(marker);
  const home=await page.request.get('/');expect(await home.text()).toContain(marker);
  expect((await page.request.put('/api/admin/hero',{data:{slides:previous}})).status()).toBe(200);
  await page.locator('.studio-sidebar').getByRole('button',{name:'Leadership',exact:true}).click();await page.getByRole('textbox',{name:'Focus area 1',exact:true}).fill('Verified leadership editing');await page.getByRole('button',{name:'Save leadership profiles',exact:true}).click();await expect(page.getByRole('status')).toContainText('Leadership profiles published',{timeout:20000});expect(await (await page.request.get('/')).text()).toContain('Verified leadership editing');expect((await page.request.put('/api/admin/leadership',{data:{leaders:previousLeadership}})).status()).toBe(200);
  await page.locator('.studio-sidebar').getByRole('button',{name:'User management',exact:true}).click();const create=page.locator('.studio-team-layout form').last();await create.getByLabel('Full name').fill('Verification publishing admin');await create.getByLabel('Email address').fill(email);await create.getByLabel('Initial password').fill(password);await create.getByRole('button',{name:'Add publishing admin'}).click();await expect(page.getByRole('status')).toContainText('created');created=true;
  expect((await publishing.request.post('/api/auth/login',{data:{email,password}})).status()).toBe(200);
  const adminPage=await publishing.newPage();await adminPage.goto('/admin',{waitUntil:'domcontentloaded'});await expect(adminPage.locator('.studio-sidebar').getByRole('button',{name:'Hero carousel'})).toBeVisible();await expect(adminPage.locator('.studio-sidebar').getByRole('button',{name:'User management'})).toHaveCount(0);
  expect((await publishing.request.put('/api/admin/hero',{data:{slides:previous}})).status()).toBe(200);
  expect((await publishing.request.post('/api/admin/managers',{data:{email,action:'toggle',active:false}})).status()).toBe(403);
  expect((await publishing.request.put('/api/admin/leadership',{data:{leaders:previousLeadership}})).status()).toBe(403);
  expect((await page.request.post('/api/admin/managers',{data:{email,action:'update',name:'Renamed verification admin',password:replacement}})).status()).toBe(200);
  expect((await publishing.request.get('/api/admin/hero')).status()).toBe(401);
  expect((await publishing.request.post('/api/auth/login',{data:{email,password:replacement}})).status()).toBe(200);
  expect((await page.request.post('/api/admin/managers',{data:{email,action:'toggle',active:false}})).status()).toBe(200);expect((await publishing.request.get('/api/admin/hero')).status()).toBe(401);
  expect((await page.request.post('/api/admin/managers',{data:{email:process.env.ADMIN_EMAIL,action:'delete'}})).status()).toBe(400);
 }finally{
  const restored=await page.request.put('/api/admin/hero',{data:{slides:previous}});expect(restored.status()).toBe(200);
  expect((await page.request.put('/api/admin/leadership',{data:{leaders:previousLeadership}})).status()).toBe(200);
  if(created)expect((await page.request.post('/api/admin/managers',{data:{email,action:'delete'}})).status()).toBe(200);
  await publishing.close();await anonymous.close();
 }
});
