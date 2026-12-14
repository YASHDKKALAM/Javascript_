function nonrepeatingchar(str,str2){
    let dict={};
    let dict2={};
    let size=str.length;
    for(let i=0;i<size;i++){
        if(dict[str[i]]){
            dict[str[i]]+=1
        }
        else{
            dict[str[i]]=1
        }
        if(dict2[str2[i]]){
            dict2[str2[i]]+=1
        }
        else{
            dict2[str2[i]]=1
        }
    }

    for(const key in dict){
        if(dict[key]!=dict2[key]) return false
    }
    return true 
    
}

console.log(nonrepeatingchar("listen","silent"))