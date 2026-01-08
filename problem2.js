// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
const counting=input=>{
    let arr=["A","E","I","O","U","a","e","i","o","u"]
    let count=0
    for(let i=0;i<=input.length;i++){
        if(input.includes(arr[i])){
            count=count+1
        }
        
    }
    return count;
}
console.log(counting("programming"));
