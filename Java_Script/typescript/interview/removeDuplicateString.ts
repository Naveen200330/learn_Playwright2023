let dup1:string="India is my Country";
let arraa:string[]=dup1.split("");
let setti=new Set<string>(arraa);

console.log(Array.from(setti).join(""));




let dup2:string="India is my Country";
let setti2=new Set<string>();
let result1:string="";
for (let ch of dup1){
    if(!setti2.has(ch)){
        setti2.add(ch);
        result1+=ch
    }
}
console.log(result1);