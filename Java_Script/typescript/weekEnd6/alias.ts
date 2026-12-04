//Union alias

type productStatus="In Stock"|"Out of Stock"|"Discontinued"

type product={

    id:number,
    name:string,
    price:number,
    category:string,
    status:productStatus

} ;

let product:product={
    id:1,
    name:"laptop",
    price:65000,
    category:"Electronics",
    status:"In Stock"

}

console.log(product);

let product1:product={
    id:1,
    name:"laptop",
    price:65000,
    category:"Electronics",
    status:"In Stock"

}

let product2:product={
    id:1,
    name:"Mobile",
    price:45000,
    category:"Electronics",
    status:"Out of Stock"

}
let product3:product={
    id:1,
    name:"DVD Player",
    price:15000,
    category:"Electronics",
    status:"Discontinued"

}


console.log(product1);
console.log(product2);
console.log(product3);


//Intersection alias

type productDetails={
    id:number,
    name:string,
    price:number,
    status:productStatus
}

type inventoryDetails={
    quantity:number,
    location:string

}

type productInfo=productDetails&inventoryDetails;

let productinfo:productInfo={

    id:2,
    name:"Mobile Phone",
    price:25000,
    quantity:50,
    location:"Chennai",
    status:"In Stock"

}

console.log(productinfo);


productinfo.price =50000;
productinfo.quantity =100;


console.log(productinfo);
