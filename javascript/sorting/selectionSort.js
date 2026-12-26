class Solution{
    slectionSort(arr){
        let size=arr.length;
        for(let i=0;i<size;i++){
            let min=i;
            for(let j=i+1;j<size;j++){
                if(arr[j]<arr[min]){
                    min=j;
                }
            }
            let temp=arr[i];
            arr[i]=arr[min];
            arr[min]=temp;

        }
        return arr;
    }
}

let obj1= new Solution();
console.log(obj1.slectionSort([5,4,1,2]));


  