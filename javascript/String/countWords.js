class Solution{
    countWord(s){
        let size=s.length;
        let flag=false;
        let count=0;
        for(let i=0;i<size;i++){
            let ch=s[i];
            if(ch>='a' && ch<='z'){
                if(!flag){
                    count++;
                    flag=true;
                }
            }
            else{
                flag=false;
            }
        }
        return count;
    }
}


let obj1=new Solution();
console.log(obj1.countWord("abc def"));