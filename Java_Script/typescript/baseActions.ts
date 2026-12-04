export class baseLogin {
    
    pageName:string;

openUrl (url:string){
    
    console.log("Navigate to url:",url)
 }
click (locator:string){
    console.log("clicked on ",locator)

}
getText (locator:string){
 //console.log(locator)
 return "Welcome admin";
}




}