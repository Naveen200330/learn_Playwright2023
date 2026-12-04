//Numeric enum

enum days{
    monday=1,
    tuesday=2,
    wednesday=3,
    thursday=4,
    friday=5,
    saturday=6,
    sunday=7
}

console.log(days[1]);

let k:string[]=[];

for (let i=1;i<=days.sunday;i++){

    k.push(days[i]);

   
}
console.log("All days:",k.join(", "));

//String Enum

enum browser{
    
    chrome="Chrome",
    fireFox="fireFox",
    edge="edge"
}

console.log(browser.chrome);
console.log(browser.fireFox);

let j:string[]=[];

let browsers=Object.values(browser);

for (let i=0;i<browsers.length;i++){

    j.push(browsers[i]);

}

console.log("All Browser:",j.join(", "));

//Hetrogenous enum

enum response{

    success=200,
    error="ERROR"

}

console.log(response.success);
console.log(response.error);

//Const enum

enum environments{

    QA="https://qa.testleaf.com",
    PROD = "https://prod.testleaf.com"
}

console.log(environments.QA);
console.log(environments.PROD);

//pratice

let selectecday=days[1];
let selectedBrowser=browser.edge;
let currentEnvironment=environments.QA;

console.log(`selectecday:${selectecday}`);
console.log(`selectedBrowser:${selectedBrowser}`);
console.log(`currentEnvironment:${currentEnvironment}`);

console.log("Days:",k.join(", "));
console.log("Browsers:",j.join(", "));