class Solution{
    findElement(arr,x){
        let low=0;
        let mid;
        let high=arr.length-1;
        while (high>=low){
            let mid=Math.floor((low+high)/2);

            if(arr[mid]==x){
                return mid;
            }
            if(arr[mid]>x){
                high=mid-1;
            }
            else{
                low=mid+1;
            }
        }
        return -1;

    }
}

let obj1=new Solution();
console.log(obj1.findElement([1,2,3,4,5,6,10],5));