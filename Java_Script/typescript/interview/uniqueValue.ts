let unique:string="Naveen";

const nm=new Map<string,number>();

for (let chm of unique){
    nm.set(chm,(nm.get(chm)|| 0)+1);
}
for (let chm of unique){
    if (nm.get(chm)===1){
        process.stdout.write(chm+"")
    }
}
console.log();