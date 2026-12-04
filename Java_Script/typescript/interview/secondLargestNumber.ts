let cab:number[]=[2,4,5,2,1,45]
let larg=-Infinity;
let secondLarg=-Infinity;
for (let q=0;q<cab.length;q++){
    if (cab[q] > larg){
        secondLarg=larg;
        larg=cab[q];

    }else if (cab[q]>secondLarg && cab[q]!==larg){
        secondLarg=cab[q];
    }

}

console.log(secondLarg);