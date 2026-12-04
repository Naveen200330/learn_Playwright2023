let str1:string='listen';
let str2:string='silent';

str1=str1.replace(/\s/g, "").toLowerCase();
str2=str2.replace(/\s/g, "").toLowerCase();

if (str1.length !== str2.length){
    console.log("Not a anagram");
}else{
    let arr1=str1.split("").sort();
    let arr2=str2.split("").sort();
    console.log(arr1.join===arr2.join ? "anagram" : "Not a anagram")
}