
const str:string="India is my country";
const words:string[]=str.split(" ");
let large:string="";
let secondLarge:string="";

for (let ord of words){

    if (ord.length > large.length){
        const temp=ord;
        secondLarge=large;
        large=temp;
    }
    else if (ord.length> secondLarge.length && ord!==large){
        secondLarge=ord;
    }

}
console.log(secondLarge);