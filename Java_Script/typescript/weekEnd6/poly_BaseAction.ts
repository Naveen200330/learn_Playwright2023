export class BaseAction {
    
    pageName:string;

    click(locator:string):void;

    click(locator:string,description:string):void;

    click(locator:string,description?:string):void{

        if (description){
           // console.log(`The user clicked ${locator} login button and navigate to createlead menu ${description}`);
            console.log(`Clicked on ${locator} (${description})`);
        }
            else{
           // console.log(`The user clicked ${locator} login button`)
            console.log(`Clicked on ${locator}`);
            }
        }

        

    }


let base=new BaseAction();
//base.click("#login");
//base.click("#lead","#createLead");