let value1:string="2abcd3";
let arr:string[]=value1.split("");
let left:number=0;
let right:number=arr.length-1;
const isLetter=(ch:string)=> /[a-zA-Z]/.test(ch);

while(left<right){
    if(!isLetter(arr[left])){
       left++
    }
    else if(!isLetter(arr[right])){
        right--;
    }
    else {
        [arr[left],arr[right]]=[arr[right],arr[left]];
        left++;
        right--;
}

}

console.log(arr.join(""));