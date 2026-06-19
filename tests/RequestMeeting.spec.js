import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {Impersonation} from '../pages/Impersonation';
import {R2O} from '../pages/R2O';
import {SearchProposal} from '../pages/SearchProposal';

test('requestmeeting', async ({page}) => {
    test.setTimeout(130000);
    const login =  new LoginPage(page);
    await login.url1();
    await login.login("Srividhya2.k", "Iopex@123");
    await page.waitForLoadState('networkidle');

    await login.url2();
    await page.waitForURL();
    await page.waitForTimeout(3000);
    await page.evaluate(() => {
       document.body.style.zoom = "67%";
    });
   const imp = new Impersonation(page);
   await imp.impersonater();
   await page.waitForLoadState('networkidle');  

    const Ready = new R2O(page);
    const newPage = await Ready.clickandwait(); 
    await newPage.waitForTimeout(3000);

     await newPage.getByRole('button', { name: 'Request Ops Meeting' }).click();
     
    const release = new SearchProposal(newPage);
       
        //await newPage.waitForLoadState('networkidle');
        await release.SearchIcon();
        await release.Enterproname();
        await newPage.waitForTimeout(3000);
        await release.ProposalClick();  
        await newPage.waitForLoadState('networkidle');
        await newPage.getByRole('button', {name: 'Request Ops Assessment Meeting '}).click();
        await newPage.waitForLoadState('networkidle');
        await newPage.getByRole('button', {name: 'Friday'}).nth(3).click();
        await newPage.waitForTimeout(3000);
        await newPage.getByRole('button', {name: ' Request Meeting '}).click();
        await newPage.waitForLoadState('networkidle');
        await newPage.close();

});
