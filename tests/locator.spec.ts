import test from "@playwright/test"

test("Enter the name in leaf ground", async({page})=>{

    await page.goto("https://leafground.com/input.xhtml");

    await page.getByPlaceholder("Babu Manickam").fill("Navsway");

    await page.waitForTimeout(5000);


})

