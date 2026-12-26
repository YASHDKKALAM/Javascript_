function isPalindrome(str){
    let size=str.length;

    for(let i=0,j=size-1;i<j;i++,j--){
        if(str[i]!=str[j]){
            return false
        }
    }
    return true
}

console.log(isPalindrome("madam"));


