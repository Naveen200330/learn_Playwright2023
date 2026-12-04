function switchcase(){

    var a='n'

    switch(true){
        case (a<0):{
        console.log("This is an negative number")
        break
        }
        case(a>0):{
        console.log("This is an postive number")
        break
    }
       case(a==0):{
        console.log("This is an Zero")
        break
    }
      default:{
      console.log("This is not an Number")
    }
    
    }

}

switchcase();