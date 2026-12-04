import {BaseAction} from "./poly_BaseAction"

class ButtonAction extends BaseAction{
 

     click(locator:string):void;

     click(locator:string,description:string):void;

     click(locator: string, description?: string): void {

    if (description!==undefined){
    console.log("clicking on Button -",description);
    super.click(locator,description)
    }
            else
            {
                super.click(locator);
               // console.log("Clicked on button:",description);

            }
  }

    clickAndVerifyText(locator:string,verifyText:string){
       console.log("Clicked and verifying text","'"+verifyText+"'on",locator);

    }

}

let Button=new ButtonAction();
Button.click("#submitBtn");
Button.click("#submitBtn","Submit Button");
Button.clickAndVerifyText("#submitBtn","Submit");
