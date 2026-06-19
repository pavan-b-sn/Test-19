const{test, expect} = require('@playwright/test');
const { time } = require('node:console');

test('login page', async ({ page }) => {
    test.setTimeout(109000);
    await page.goto("https://olanpiqademo.service-now.com/");
    //await expect(page).toHaveTitle("Service Portal - Offer Lifecycle Operations");
    await page.locator('#username').fill("Srividhya2.k");
    await page.locator('#password').fill("Iopex@123");
    await page.click('button[name="login"]');
    await page.waitForTimeout(5000);
    
    await page.goto('https://olanpiqademo.service-now.com/now/nav/ui/classic/params/target/ola');
    //await page.waitForTimeout(2000);
    await page.waitForURL();
    await page.getByRole('button', {name:'Srividhya2 k: Available'}).click(); 
    
    await page.getByRole('button', { name: 'Impersonate user' }).click();

    await page.evaluate(() => {
        document.body.style.zoom = "67%";
    });

    await page.getByRole('combobox', { name: 'Select a user' }).fill("Upneet Singh");
    await page.waitForTimeout(2000);
    await page.locator('.now-dropdown-list-labels').getByText('Upneet Singh').click();
    
    const mylocal = page.locator('.now-modal-footer-button').getByRole('button', { name: 'Impersonate user' });
    await expect(mylocal).toBeVisible();
    await page.waitForTimeout(2000);
    await mylocal.click();
    await page.waitForURL();
    await page.waitForTimeout(3000);

    //const  fra = page.frames();
    //console.log("Number of frames:"+fra.length);
    //await page.locator('iframe[name="gsft_main"]').contentFrame().getByText('| Proposal Lifecycle').click();
    const promise = page.waitForEvent('popup');
    await page.frameLocator('iframe[name="gsft_main"]').getByText(' | Proposal Lifecycle Application ').click();
    const newPage = await promise;
    //await expect(newPage).toHaveTitle('OLA Proposals Page - Back to OLA');
    //await newPage.waitForTimeout(3000);

    const proposal = newPage.getByText('Create Proposal');
    await expect(proposal).toBeVisible();
    await proposal.click();
    await newPage.waitForTimeout(3000);

    await newPage.locator('#s2id_autogen2').fill('App Engine');
    await newPage.waitForTimeout(3000);
    await newPage.keyboard.press('Enter');
    await newPage.locator('#name').fill('Test Automation');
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

    
    await newPage.getByRole('button', {name:' Submit Proposal & Request Review '}).click();
    await newPage.waitForTimeout(3000);

    
    await page.close();
    
    
    
})