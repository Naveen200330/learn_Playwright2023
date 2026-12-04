let axc:string="car";
let revs:string="";
for(let i=axc.length-1;i>=0;i--){
    revs+=axc[i];
}
console.log(axc===revs ? "palindrone" : "Not palindrone")