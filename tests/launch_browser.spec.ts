import test, { chromium } from "@playwright/test"

test("launch The Browser", async()=>{

   let browser= await chromium.launch();

   let context=await browser.newContext();

   let page=await context.newPage();

   await page.goto("https://leaftaps.com/opentaps/control/login");

   await page.close();

});