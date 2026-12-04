let numbi:number=6

;
let isPrime=true;

if (numbi<=1){
    isPrime=false;
}
else{
    for(let i=2;i<=Math.sqrt(numbi);i++){
        if (numbi%i===0){
            isPrime=false;
            break;
        }
        
    }
}

console.log(isPrime ? `${numbi} is prime number` :`${numbi} is not a prime number`);