let vowel1:string="hello";
let arra:string[]=vowel1.split("");
let vo:string="aeiouAEIOU";
let lefty:number=0;
let righty:number=arra.length-1;

while (lefty<righty){
    if (!vo.includes(arra[lefty])){
        lefty++;
    }
    else if(!vo.includes(arra[righty])){
        righty--;
    }
    else{
        [arra[lefty],arra[righty]]=[arra[righty],arra[lefty]];
        lefty++;
        righty--;
           }

}

console.log(arra.join(""));