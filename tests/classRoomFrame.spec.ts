import { expect } from "@playwright/test";
import test from "@playwright/test"

test ("Frame",async({page})=>{

    let action="dismiss";

    page.on("dialog",async(dia)=>{

        if (action==="accept"){

   dia.accept("NAVEEN");

        }

        else{

            dia.dismiss();
        }

});

await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_prompt");

await page.frameLocator("[id='iframeResult']").locator("//button[@onclick='myFunction()']").click();

if (action==="accept"){
expect (page.frameLocator("[id='iframeResult']").locator("//p[@id='demo']")).toHaveText("Hello NAVEEN! How are you today?");
}
else{

expect (page.frameLocator("[id='iframeResult']").locator("//p[@id='demo']")).toHaveText("User cancelled the prompt.");
}

const result=await page.frameLocator("[id='iframeResult']").locator("//p[@id='demo']").innerText();

console.log(result);

});