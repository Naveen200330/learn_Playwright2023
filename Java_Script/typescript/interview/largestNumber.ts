let lar:number[]=[2,3,6,7,8,2,4];
let largest=lar[0];
for (let i=2;i<=lar.length-1;i++){
    if (lar[i]>largest){
        largest=lar[i]
    }
}
console.log("largest number",largest);