let di:number=5;

for(let i=1;i<=di;i++){
    console.log(" ".repeat(di-i)+"*".repeat(2*i-1))
}
for (let j=di-1;j>=1;j--){
    console.log(" ".repeat(di-j)+"*".repeat(2*j-1))
}