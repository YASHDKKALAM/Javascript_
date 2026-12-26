function findword(str){
    let size=str.length;
    let result=[];

    for(let i=0;i<size;i++){
        let ch=str[i];
        if (ch>='a' && ch<='z' || ch>='A' && ch<='Z'  ){
            result.push(ch);
        }
    }
    return result;
}



console.log(findword("aP@p3lE#1xB!a2nA$7"))