import { baseLogin } from "./baseActions";

 class loginAction extends baseLogin {

    usernameLocator:string;
    passwordLocator:string;
    loginButtonLocator:string;


    login (username:string,password:string){


        this.usernameLocator;
       // console.log("username:",username);
        this.passwordLocator;
       // console.log("password:",password);
        this.loginButtonLocator;
        console.log("Login succesfully for user:",username)

    }
  

 }

 const login1 = new loginAction();
 login1.openUrl("https://www.facebook.com/")
 login1.click("#loginbtn")
 login1.login("Admin","12345678");


 



