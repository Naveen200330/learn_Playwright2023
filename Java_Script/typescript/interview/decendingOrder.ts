let desArray:number[]=[3,4,56,7,32,5];

for (let k=0;k<=desArray.length-1;k++){
    for(let h=k+1;h<=desArray.length-1;h++){
        if (desArray[k]< desArray[h]){
            const temp=desArray[k];
            desArray[k]=desArray[h];
            desArray[h]=temp;
        }
    }
}

console.log(desArray.join(" "));