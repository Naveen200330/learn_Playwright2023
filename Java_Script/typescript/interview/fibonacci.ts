let numb1:number=10;
let first:number=0;
let second:number=1;
let out=`${first},${second}`;
for (let i=3;i<=numb1;i++){
    let next=first+second;
    out+=`,${next}`;
    first=second;
    second=next;
}
console.log(out);