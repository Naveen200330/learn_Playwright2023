let abd:string="India is my Country";
let cbd=abd.replace(/\s/g,"").toLowerCase();

let mappy=new Map<string,number>();

for (let ab of cbd){
    mappy.set(ab,(mappy.get(ab) || 0)+1);
}
for (let [ab,value] of mappy){
    if (value>1){
        process.stdout.write(ab+"");
    }
}

console.log();


let abd1:string="India is my Country";
let cbd1=abd1.replace(/\s/g,"").toLowerCase();

let mappy1=new Map<string,number>();

for (let ab of cbd1){
    mappy1.set(ab,(mappy1.get(ab) || 0)+1);
}
for (let [ab,value] of mappy1){
    if (value>1){
        process.stdout.write(ab+"");
    }
}

console.log();