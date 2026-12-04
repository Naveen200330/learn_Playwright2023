let int: string = "NAAsway";
const mapp = new Map<string, number>();
for (const chr of int) {
 mapp.set(chr, (mapp.get(chr) || 0) + 1);
}
for (let chr of int){
    if (mapp.get(chr)===1){
        
        process.stdout.write(chr);
    }

}


