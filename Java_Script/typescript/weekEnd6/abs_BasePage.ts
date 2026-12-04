export abstract class  BasePage implements IPageActions{

    pageName:string;

    constructor(pageName:string){
        this.pageName=pageName;
    }

    logPagelnfo(){
        console.log("Page:",this.pageName);
    }

    abstract open(url: string): void;

    abstract gettitle(): string;

    abstract isElementVisible(locator: string): boolean;
}