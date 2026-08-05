import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {Impersonation} from '../pages/Impersonation';
//import {R2O} from '../pages/R2O';
//import {SearchProposal} from '../pages/SearchProposal';
import {SerchProposal} from '../pages/SerchProposalPage';


test('acceptproposal', async ({page}) => {
    test.setTimeout(140000);
    const login =  new LoginPage(page);
    await login.url1();
    await login.login();
    await page.waitForLoadState('networkidle');

    await login.url2();
    await page.waitForURL('https://olanpiqademo.service-now.com/now/nav/ui/classic/params/target/ola');
    await page.waitForTimeout(3000);

    await page.evaluate(() => {
       document.body.style.zoom = "67%";
    });

   const imp = new Impersonation(page);
   await imp.impersonaterUser('hillary.jones');
   await page.waitForLoadState('networkidle');;

   const newPage = await imp.R2OPage();

      const Flow2 = new SerchProposal(newPage);

      await Flow2.clickReviewProposalBtn();

      await Flow2.clickRows([1, 2, 3, 4, 5, 7, 8, 9, 10]);
      await newPage.waitForTimeout(5000);
      await newPage.getByRole('button', { name: 'Done' }).click();
      await newPage.waitForLoadState('networkidle');
      await newPage.close();
    
    
})