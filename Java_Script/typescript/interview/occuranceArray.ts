let word:string="Navsway";
const pam=new Map<string,number>();

for (let ch of word){
    pam.set(ch,(pam.get(ch) || 0)+1);
}
console.log(pam);