let nnn:string="dw34fdf434jdf53";
let sum=0;

let reg=nnn.match(/\d+/g);
if (reg){
    for (let ca of reg){
            sum+=parseInt(ca,10);
    }
}
console.log(sum);