function countChar(str){
    let size=str.length;
    let dict={};
    for(let i=0;i<size;i++){
        if(dict[str[i]]){
            dict[str[i]]+=1;
        }
        else{
            dict[str[i]]=1;
        }
    }
    /*for (const key in dict){
        console.log(key,dict[key]);

    }*/
    return dict;
}


console.log(countChar("aabbcc"));