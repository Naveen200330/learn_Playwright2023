
const data= new Promise((resolve,reject)=>{

    setTimeout(()=>{

        let a=56;

        if (a){
            resolve("Navsway")
        }else{
            reject(new Error("no data"))
        }

    },5000);

});

data.then((a)=>{
console.log(a);
}).catch((error)=>{
    console.log(error)
}).finally(()=>{
    console.log("Finished")
});