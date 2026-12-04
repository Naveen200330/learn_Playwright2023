import test from "@playwright/test"

test ("Handle the prompt alert",async({page})=>{

    page.on("dialog",async(dia)=>{

       if (dia.type()==="prompt"){

       await dia.accept("Automation Testing");
    }   
       else{

    await dia.dismiss();}

});

    await page.goto("https://demoqa.com/alerts");

    await page.locator("//button[@id='promtButton']").click();

    await page.locator("//button[@id='confirmButton']").click();

    await page.locator("//button[@id='timerAlertButton']").click({timeout:5000});

    await page.locator("//button[@id='alertButton']").click();

    await page.waitForTimeout(5000);


});


