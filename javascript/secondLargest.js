function secondLargest(arr){

    let lar=-Infinity;
    let seclar=-Infinity;
    for (let i=0;i<arr.length;i++){
        if(arr[i]>lar){
            seclar=lar;
            lar=arr[i];
        }
        else if(arr[i]>seclar && seclar!=lar){
            seclar=arr[i];
        }
    }
    return seclar;
}


console.log(secondLargest([1,2,3]));