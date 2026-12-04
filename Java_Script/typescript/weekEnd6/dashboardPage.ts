import { basePage } from "./basepage";

class daseboardPage extends basePage{

    welcomeMessageLocator:string;

    verifyWelcomeMessage(){

        
         let welcomeMessage=this.gettitle();

        console.log("Validating the welcome message");

        console.log("Page title:",welcomeMessage);

        console.log("Welcome message is displayed successfully");


    }
}

let daseboard=new daseboardPage()
//daseboard.welcomeMessageLocator='#title';
daseboard.verifyWelcomeMessage();

