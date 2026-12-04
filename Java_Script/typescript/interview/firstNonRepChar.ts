let abc:string="automation";
let mapie=new Map<string,number>();

for (let chi of abc){
    mapie.set(chi,(mapie.get(chi) || 0)+1);
}

for (let [chi,value] of mapie){
    if (value===1){
        console.log(chi);
        break;
    }
}