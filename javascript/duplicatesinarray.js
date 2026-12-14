function duplicateElem(arr){

    let dict={}
    let size=arr.length
    for(let i=0;i<=size-1;i++){
        if(dict[arr[i]]){
            dict[arr[i]]+=1;
        }
        else{
            dict[arr[i]]=1;
        }
    }
    let result=[];
    for(const key in dict){
        if(dict[key]>1){
            result.push(key)
        }
    }
    return result;
}

console.log(duplicateElem([1, 2, 3, 2, 4, 1, 5]));