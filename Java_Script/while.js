let i=15

while (i>=0){
    let a=i
    
    while(a%5==0){
       console.log(a)
       
       a--
    }
    
    i--
}


function dowhile(){

    let n=1

    do{
        console.log(n)
        n++
    }while(n<6)
}

dowhile();