import {BaseAction} from "./poly_BaseAction"

class inputActions extends BaseAction{

    click(locator: string): void;
    click(locator: string, description: string): void;
    click(locator: string, description?: string): void {

        if(description!==undefined){
        console.log("Clicking on input field -","("+description+")");
        super.click(locator,description);
        }else{
            super.click(locator);
        }
}

 fill(locator:string, value:string):void{
        console.log("Entering text '"+value+"'"," in",locator)

     }

}

let inpAction=new inputActions();
inpAction.click("#username","Username Field");
inpAction.fill("#username","Admin");