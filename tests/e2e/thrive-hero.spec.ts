import {test,expect}from'@playwright/test';
test.use({reducedMotion:'no-preference'});
test('hero keeps full accessible text, fills photos and respects reduced motion',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});await page.goto('/',{waitUntil:'domcontentloaded'});const hero=page.getByRole('region',{name:'Thrive highlights',exact:true});await expect(hero).toHaveAttribute('data-hero-motion','on');await expect(hero.getByRole('heading',{level:1})).toHaveAccessibleName('A world where everyone can thrive.');
 expect(await hero.locator('h1').evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeLessThanOrEqual(54);
 await expect(hero.locator('.thrive-hero-photograph img')).toHaveCSS('object-fit','cover');await expect(hero.locator('.hero-written-word>span').first()).toHaveCSS('animation-name','hero-letter-write');
 await hero.getByRole('button',{name:'Next hero slide',exact:true}).click();await expect(hero.locator('.thrive-hero-photograph img')).toHaveAttribute('alt',/Mutari Liman/);await expect(hero.getByRole('heading',{level:1})).toHaveAccessibleName(/potential/);
 await page.getByLabel('Accessibility preferences',{exact:true}).click();await page.getByLabel('Reduce motion',{exact:true}).check();await expect(hero).toHaveAttribute('data-hero-motion','off');await expect(hero.locator('.hero-written-word>span').first()).toHaveCSS('animation-name','none');await page.getByLabel('Accessibility preferences',{exact:true}).click();
 await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await expect(hero.locator('.thrive-hero-photograph img')).toHaveCSS('object-fit','cover');
});
