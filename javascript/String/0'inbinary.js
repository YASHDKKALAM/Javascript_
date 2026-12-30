class Solution{
    check0InBinary(s){
        let first=s.indexOf("1");
        let last=s.lastIndexOf("1");
        for(let i=first;i<last;i++){
            if(s[i]=='0'){
                return false;
            }
        }
        return true;
    }
}


let obj1=new Solution();
console.log(obj1.check0InBinary("1110001"));