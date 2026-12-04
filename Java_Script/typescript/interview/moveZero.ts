const zero:number[]=[2,0,4,0,7,0,10,12];
let nu:number=0;
for (let i=0;i<=zero.length-1;i++){
    if (zero[i] !==0){
        const temp=zero[nu];
        zero[nu]=zero[i];
        zero[i]=temp;
        nu++;
    }
}
console.log(zero.join(" "));