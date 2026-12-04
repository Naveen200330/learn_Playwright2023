let revArr:number[]=[12,35,6,7,2,1];
 let start=0;
 let end=revArr.length-1;
 while(start<end){
    const temp=revArr[start];
    revArr[start]=revArr[end];
    revArr[end]=temp;
    start++;
    end--;
 }

 console.log(revArr.join(" "))