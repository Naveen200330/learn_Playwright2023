let mf:number=23444
let reversed:number=0

while(mf !== 0){
    let digit=mf%10;
     reversed=reversed*10+digit;
   mf= Math.trunc(mf/10);

}

console.log(reversed)