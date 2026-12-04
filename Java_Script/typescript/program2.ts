
// let inp:string="India is my country"
// let map=new Map<string,number>();
  
// for (let ch of inp){
//      (map.set(ch,(map.get(ch) || 0, +1)))
//     }

// console.log(map)


let inp:string="Naveen"
const map=new Map<string,number>()

for (let ch of inp){
    map.set(ch,(map.get(ch) ||0,+1))
}

console.log(map)