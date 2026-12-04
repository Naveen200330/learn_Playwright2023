import test from '@playwright/test'

test("Login The Salesforce Page",async({page})=>{

    await page.goto("https://login.salesforce.com/?locale=in");

    await page.locator("#username").fill("Usernamedilipkumar.rajendran@testleaf.com");

    await page.locator("//input[@id='Login']").click();
    
    await page.locator("//input[@id='password']").fill("TestLeaf@2025");

    await page.locator("//input[@id='Login']").click();

    await page.waitForTimeout(2000);

});