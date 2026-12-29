function printString(s, ch, count){
let size=s.length,i=0;
let occ=0;

for( i=0;i<size;i++){
    if(s[i]==ch){
        occ++;
    }
    if(occ === count){
        break;
    }
}
if(i<size-1){
return s.substring(i+1);
}
else{
    return "";
}

}



let s = "Thisisdemostring";
let ch = "i";
let count = 3;

console.log(printString(s, ch, count));