class Solution{
    countDistinct(arr){
        let size=arr.length;
        let dict={};
        let dictarr=[];
        for(let i=0;i<size;i++){
            if(dict[arr[i]]){
                dict[arr[i]]+=1;
            }
            else{
                dict[arr[i]]=1;
            }
        }
        for(let key in dict){
            dictarr.push(key);
        }
        return dictarr;
    }
}






let obj1=new Solution();
console.log(obj1.countDistinct([2, 2, 3, 2]));