import test from "@playwright/test"

test("Window Handling",async({page,context})=>{

    test.setTimeout(60000);

   await page.goto("https://www.amazon.in/");

   await page.locator("#twotabsearchtextbox").first().fill("Furniture");

   await page.locator("#nav-search-submit-button").click();

   const newPromiseWindow= context.waitForEvent("page");

   await page.locator("(//a[@class='a-link-normal s-line-clamp-3 s-link-style a-text-normal']/h2)[1]").click();

   const newPage=await newPromiseWindow;

   newPage.waitForLoadState();

   await newPage.locator("//input[@title='Add to Shopping Cart']").click();

   await newPage.waitForTimeout(5000);

});