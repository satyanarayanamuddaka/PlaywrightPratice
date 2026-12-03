
import {test, expect} from '@playwright/test';

test( 'login to Orange HRM demo application', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

   await page.getByPlaceholder("Username").fill('Admin');
   await page.locator('//input[@placeholder="Password"]').fill('admin123');
   await page.locator('//button[@type="submit"]').click();
   await page.waitForTimeout(5000);
    await page.locator('//span[@class="oxd-userdropdown-tab"]').click();
        await page.locator('//a[text()="Logout"]').click();
await page.waitForTimeout(5000);

    });