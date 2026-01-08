// problem 1 Write a function that takes a string and returns it reversed.
const reversed = word=>{
    let reverse=""
    for (let i = word.length-1;i>=0;i--)
        reverse=reverse+word[i]
   return reverse
    
}
console.log(reversed("hello"));
