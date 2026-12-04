let inc:string="ABC"
let g:string=""

for (let i=0;i<inc.length;i++){
    let code=inc.charCodeAt(i);
    g=g+String.fromCharCode(code+3);
}

console.log(g);