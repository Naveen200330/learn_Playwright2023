function findOddOrEven(){

    var x=8

    if (x%2==0){
        console.log('This is an even number')
    }

    else{
        console.log('This is an odd number')
    }

}

//findOddOrEven();


function userLogin(){

    var username='Admin'
    var isAccountActive=true

    if (!isAccountActive){
        console.log('User account is inactive')
    }
    else if (username=='Admin'){
        console.log('Welcome Admin')
    }
    else if (username=='StoreGroup'){
        console.log('Welcome StoreGroup')
    }
    else if (username=='Cashier'){
        console.log('Welcome Cashier')
    }
    else{
        console.log("The username is not Valid")
    }

}

userLogin();
