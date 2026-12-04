let mis:number[]=[1,2,4,5,6];
let le:number=mis.length+1;
let total:number=(le*(le+1)/2);
let sum2=mis.reduce((arri,numm)=>arri+numm,0);
console.log(total-sum2);