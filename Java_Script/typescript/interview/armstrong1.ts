let num1:number=9474;
let realNum:number=num1;
let sum1:number=0;

const digi:number=String(num1).length;
let temp=num1;
while (temp>0){
    let remainder:number=temp%10;
    sum1+=Math.pow(remainder,digi);
    temp=Math.trunc(temp/10);
}
console.log(sum1===num1 ? "Armstrong" : "Not a Armstrong");