class Solution{
    bubblesort(arr){
        let size=arr.length;
        let swapped='';
        for(let i=0;i<size;i++){
            for(let j=0;j<size;j++){
                if(arr[j]>arr[j+1]){
                    [arr[j+1],arr[j]]=[arr[j],arr[j+1]];
                }
            }
        }
        return arr;
    }
}

let obj1 = new Solution();
console.log(obj1.bubblesort([3,2,1]));


