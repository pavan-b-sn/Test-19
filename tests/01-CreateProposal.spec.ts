import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { Impersonation } from '../pages/Impersonation';
import { ProposalPage } from '../pages/ProposalPage';
//import {R2O} from '../pages/R2O';

test('createproposal', async ({page}) => {
    test.setTimeout(1090000);
   const login =  new LoginPage(page);
   await login.url1();
   await login.login();
   await page.waitForLoadState('networkidle');
   //await page.waitForTimeout(5000);
   await login.url2();
   await page.waitForURL('https://olanpiqademo.service-now.com/now/nav/ui/classic/params/target/ola');
   await page.waitForTimeout(3000);

   await page.evaluate(() => {
        document.body.style.zoom = "67%";
    });

   const imp = new Impersonation(page);
   await imp.impersonaterUser('upneet.singh');
   await page.waitForLoadState('networkidle');

   const newPage = await imp.R2OPage();

   const proposalPage= new ProposalPage(newPage);
   await proposalPage.clickCreateProposal();
   await proposalPage.selectProductName('App Engine');
   await proposalPage.enterNameandDesc('NewProposal-2', 'test');
   await proposalPage.SelectPropTypeandAdditional('New Offer', 'New product');
   await proposalPage.SelectRelease('Australia');
   await proposalPage.SelectCommitteeAndGTMAndSKU('Yes', 'cGTM/restricted', 'No');
   await proposalPage.SelectpricingStrategist('Upneet Singh');
   await proposalPage.SelectOps();
   await proposalPage.SelectBusinessUnit('A Balaji Kumar');
   await proposalPage.selectUplaodFile('C:\\Playwright Automation\\tests\\uploadfiles\\Decision_2026-01-05.xlsx');
   await proposalPage.ClickSubmit();
   await newPage.waitForTimeout(5000);
   await expect(newPage.getByText('BREAKDOWN & DETAILS')).toBeVisible({timeout: 10000});
   //await newPage.waitForLoadState('networkidle');
  // const Title = newPage.locator('.proposals-title-container').filter({ hasText: 'Proposal Dashboard' });
   //await expect(Title).toBeVisible({timeout: 10000});
   //await newPage.close();
   //await expect(newPage.getByTitle('Return to the proposals dashboard (You are already there)')).toBeVisible({timeout: 3000});
   //await expect(newPage.locator('.proposals-subtitle', {hasText: 'Ready To Operate'})).toBeVisible({timeout:10000});
   //await expect(homepage).toBeVisible({timeout: 10000});
   //await expect(dashboard).toBeVisible();
   
    
    

});