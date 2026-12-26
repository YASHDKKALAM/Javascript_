function reverseString(str){
    let result="";
    let size=str.length;
    for(let i=size-1;i>=0;i--){
        result=result+str[i]
    }
    return result;
}

console.log(reverseString("yash"))


