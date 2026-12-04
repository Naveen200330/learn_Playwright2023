function flattedArray(arr){

    let result=[];

    for (let element of arr){

        if (Array.isArray(element)){
    let flat=flattedArray(element);

     for (let value of flat){
        result.push(value);
     }
    }else{
        result.push(element);

    }

    }

    return result;

}

console.log (flattedArray([1, [2, 3], [4, [5, 6]],[7,8]]));