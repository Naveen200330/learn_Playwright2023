import {test as base} from "@playwright/test";

export const test=base.extend<{myMessage:string}>({
    myMessage: async({},use)=>{
      await use("Naveen")  ;
    }
        
    
});