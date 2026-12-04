let st1:string="Java is powerful";
let spl:string[]=st1.split(" ");
let rever:string="";

for (let wrd of spl){
    let rev:string="";
    for (let i=wrd.length-1;i>=0;i--){
        rev+=wrd[i];
    }
    rever+=rev+" ";
}

console.log(rever);