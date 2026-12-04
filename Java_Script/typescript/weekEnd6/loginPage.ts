import {basePage} from "./basepage"

class loginPage extends basePage{

    usernameLocator:string;
    passwordLocator:string;
    loginLocator:string;

    login (username:string,password:string){
         
        this.click(this.usernameLocator);
        this.fill(username,this.usernameLocator)
    
        this.click(this.passwordLocator);
        this.fill(password,this.passwordLocator)
        
        // console.log("Clicking on",this.passwordLocator);

        // console.log("Entering text:",password,"in",this.passwordLocator);

        this.click(this.loginLocator);
        // console.log("clicking on",this.loginLocator);

        console.log("Login action completed for",username);

    }


}

let logepage1=new loginPage();
logepage1.openUrl("https://openoscurce-demo.orangehrmlive.com/")
logepage1.usernameLocator="#username";
logepage1.passwordLocator="#password";
logepage1.loginLocator="#loginBtn";


logepage1.login("Admin","admin123");
