function removeduplicates(arr){
    let size=arr.length;
    let dict={};
    let result=[];
    for(let i=0;i<size;i++){
        if(!dict[arr[i]]){
            dict[arr[i]]=1
            result.push(arr[i])
        }
    }
    return result;
}


console.log(removeduplicates([1,1,2,3,4,5,4,3,2,1]))

