import test from "@playwright/test"

test("",async({page})=>{

    await page.goto("https://leaftaps.com/opentaps/control/main");

    await page.getByRole("textbox",{name: "Username"}).fill("demosalesmanager");

    await page.locator("//input[@type='password']").fill("crmsfa");

    await page.waitForTimeout(3000)

})

