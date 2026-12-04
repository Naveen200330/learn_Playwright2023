import { BasePage } from "./abs_BasePage";

class DashboardPage extends BasePage{

     open(url: string): void {
        console.log("Navigating to dashboard page:",url)
    }

    gettitle(): string {
        return "Dashboard - OrangeHRM";
    }

    isElementVisible(locator: string): boolean {
        let result=true
        console.log("Element",locator, "is visible",result); 
        return result;
    }

    verifyWelcomeMessage():void{
        console.log("Dashboard welcome message is displayed successfully")

    }

}

let dashboard=new DashboardPage("Dashboard Page");
dashboard.logPagelnfo();
dashboard.open("https://opensource-demo.orangehrmlive.com/");
console.log(dashboard.gettitle());
dashboard.isElementVisible("#welcome");
dashboard.verifyWelcomeMessage();