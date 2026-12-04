 interface IPageActions{

    open (url:string):void;

    gettitle():string;

    isElementVisible(locator:string):boolean;

}