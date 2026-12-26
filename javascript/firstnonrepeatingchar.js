function nonrepeatingchar(str){
    let dict={};
    let size=str.length;
    for(let i=0;i<size;i++){
        if(dict[str[i]]){
            dict[str[i]]+=1
        }
        else{
            dict[str[i]]=1
        }
    }
    for(const key in dict){
        //console.log(key,dict[key])
        if(dict[key]===1){
            return key
        }
    }
}

console.log(nonrepeatingchar("aabbcde"))

