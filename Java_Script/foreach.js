// let family =['Masilamani','Kalavathi','Divya','Naveen']

// family.forEach((Name,index)=>{
//     console.log(index,Name)
// });                                            //function or =>



let family =['Masilamani','Kalavathi','Divya','Naveen']

family.forEach(function(Name,index){
    console.log(index,Name)
});


let names='hello javascript'
console.log(names.trim())

let name='hello javascript'
console.log(name.toUpperCase())

let na='hello javascript'
console.log(na.includes('a'))


let power='Spider man'
console.log(power.slice(-4))

let powers='Spider man'
console.log(powers.substring(2,8))

let reverse='Wondersoft'

console.log(reverse.split('').reverse().join(""))


function palindrome(str){

    let reverse=str.split('').reverse().join('')
    if (str==reverse){
        console.log(str)
    }
}

palindrome("racecar")