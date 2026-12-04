import {BasePage} from "./abs_BasePage"

class abs_LoginPage extends BasePage{

    open(url: string): void {
        console.log("Navigating to login Page:",url)
    }

    gettitle(): string {
        return "Login Page - OrangeHRM";
    }

    isElementVisible(locator: string): boolean {
        let result=true
        console.log("Element",locator, "is visible",result); 
        return result;
        
    }

    login (username:string,password:string):void{
        console.log("login successfully")

    }

}

let loginpage=new abs_LoginPage("Login");
loginpage.logPagelnfo();
loginpage.open(" https://opensource-demo.orangehrmlive.com/");
console.log(loginpage.gettitle());
loginpage.isElementVisible("#username");
loginpage.login("admin","Pass123");