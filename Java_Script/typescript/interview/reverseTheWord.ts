let w:string="Navsway is powerful";
let kj:string[]=w.split(" ");
let result:string=""

for (let i=kj.length-1;i>=0;i--){
        result+=kj[i]+" ";
}
console.log(result.trim());