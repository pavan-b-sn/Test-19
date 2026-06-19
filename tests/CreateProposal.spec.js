import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { Impersonation } from '../pages/Impersonation';
import {R2O} from '../pages/R2O';

test('createproposal', async ({page}) => {
    test.setTimeout(1090000);
   const login =  new LoginPage(page);
   await login.url1();
   await login.login("Srividhya2.k", "Iopex@123");
   await page.waitForLoadState('networkidle');
   //await page.waitForTimeout(5000);
   await login.url2();
   await page.waitForURL();
   await page.waitForTimeout(3000);
   await page.evaluate(() => {
        document.body.style.zoom = "67%";
    });
   const imp = new Impersonation(page);
   await imp.impersonater();
   await page.waitForLoadState('networkidle');

   const popup = new R2O(page);
   const newPage = await popup.clickandwait();
   //await page.waitForTimeout(3000);
    //const promise = page.waitForEvent('popup');
    //await page.frameLocator('iframe[name="gsft_main"]').getByText(' | Proposal Lifecycle Application ').click();
    //const newPage = await promise;
    //await expect(newPage).toHaveTitle('OLA Proposals Page - Back to OLA');
    //await newPage.waitForTimeout(3000);

    const proposal = newPage.getByText('Create Proposal');
    //await expect(proposal).toBeVisible();
    await proposal.click();
    await newPage.waitForTimeout(3000);

    await newPage.locator('#s2id_autogen2').fill('App Engine');
    await newPage.waitForTimeout(3000);
    await newPage.keyboard.press('Enter');
    await newPage.locator('#name').fill('Test Automation1');
    await newPage.locator('#description').fill('test');
    await newPage.waitForTimeout(1000);
    await newPage.locator('#type').first().selectOption('New Offer');
    await newPage.waitForTimeout(1000);
    await newPage.locator('#additionalLogic').selectOption({label:'New product'});
    await newPage.waitForTimeout(2000);
    await newPage.locator('#releaseWindow').selectOption('Australia');
    await newPage.locator('#namingCommitee').selectOption('Yes');
    await newPage.locator('#gtmApproach').selectOption('cGTM/restricted');
    await newPage.locator('#newSkuExpected').selectOption('No');
    //await newPage.getByRole('combobox', { name: 'Who is the Pricing Strategist?' }).fill("Upneet singh");
    await newPage.locator('#select2-chosen-4').first().click();
    await newPage.locator('#s2id_autogen4_search').first().fill('Upneet Singh');
    await newPage.waitForTimeout(2000);
    await newPage.keyboard.press('Enter');
    //await newPage.locator('#select2-result-label-79').getByText('Upneet Singh').click();
    
    await newPage.locator('#s2id_autogen5').click();
    await newPage.waitForTimeout(2000);
    await newPage.keyboard.press('Enter');
    
    await newPage.locator('#s2id_autogen10').fill('A Balaji Kumar');
    await newPage.waitForTimeout(2000);
    await newPage.keyboard.press('Enter');

    const filechooserpromise = newPage.waitForEvent('filechooser');
    await newPage.getByRole('button', {name:' Browse '}).click();
    const file = await filechooserpromise;
    await file.setFiles('C:\\Playwright Automation\\tests\\uploadfiles\\Heatmap (48).pdf');
    await newPage.waitForTimeout(2000);

    await page.evaluate(() => {
        document.body.style.zoom = "33%";
    });
    
    //await newPage.getByRole('button', {name:' Submit Proposal & Request Review '}).click();
    //await newPage.waitForTimeout(3000);

    
    await page.close();
    
    

})