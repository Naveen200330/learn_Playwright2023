
let vow1:string="Automation";
let vowels:string="aeiouAEIOU";
let resul:string="";
for (let chw of vow1){
    if (!vowels.includes(chw)){
        resul+=chw;
    }
}

console.log(resul);