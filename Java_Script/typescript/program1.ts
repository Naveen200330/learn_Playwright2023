let input:string="India is my country"
let reverse:string=""

for (let i=input.length-1;i>=0;i--){
    reverse+=input[i];
}

console.log(`Reserved string ${reverse}`)
