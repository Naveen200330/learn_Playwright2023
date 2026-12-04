let mj:string="Automation";
let vowelss:string="aeiouAEIOU";
let resultt:string="";

for(let cj of mj){
    
        resultt+=vowelss.includes(cj)? "X" : cj
    
}

console.log(resultt);