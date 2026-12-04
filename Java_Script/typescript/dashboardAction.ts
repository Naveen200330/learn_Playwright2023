import { baseLogin } from "./baseActions";

class dashboardAction extends baseLogin{

    welcomeTextLocator:string;

    verifyDashboard(){

        let welcomeText=this.getText(this.welcomeTextLocator);

        console.log("Dashboard Welcome Text:",welcomeText);

    }
    
}


let dashboard=new dashboardAction();
dashboard.openUrl("https://www.facebook.com/");
dashboard.welcomeTextLocator='#welcome'
dashboard.verifyDashboard();


