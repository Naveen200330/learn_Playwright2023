function intersection (){
    let arr1=[12,3,56,6,7]
    let arr2=[6,5,50,3,7]
    let arr3=[]

    for (let i=0;i<arr1.length;i++){
        for (let j=0;j<arr2.length;j++){

            if (arr1[i]===arr2[j]){
              arr3.push(arr1[i])
            }

        }
       
    }
     console.log(arr3)
}

intersection();