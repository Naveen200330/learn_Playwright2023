export class basePage {
                                                     
    pageName:string;

    openUrl(url:string){
        
        console.log("Navigating to url:",url);

    
    }
    gettitle():string{
        return "OrangeHRM - Dashboard";
    }

    click(locator:string){
       console.log("Clicking on:",locator)

    }
    fill(locator:string,value:string){
     console.log("Entering text",locator,"in",value)

    }



}