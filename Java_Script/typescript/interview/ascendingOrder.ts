let npc:number[]=[9,1,7,6,3,0,6,0,2,1];

for (let x=0;x<=npc.length-1;x++){
    for(let y=x+1;y<=npc.length-1;y++){
        if (npc[x]>npc[y]){
            const temp=npc[x];
            npc[x]=npc[y];
            npc[y]=temp;
        }
    }
}

console.log(npc.join(" "))