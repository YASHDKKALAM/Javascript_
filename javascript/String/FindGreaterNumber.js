function extractMaximum(s){
    let size=s.length;
    let ans=-1;
    let num=0;
    for(let i=0;i<size;i++){
        let ch=s[i];
        if(ch>=0 && ch<=9){
            num=num*10+Number(ch);
            ans=Math.max(ans,num);
        }
        else{
            num=0;
        }

    }
    return ans;
}



let s = "100klh564abc365bg";
console.log(extractMaximum(s));