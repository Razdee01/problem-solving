// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.
const capital=input=>{
    const words=input.split(' ')
   for(let i=0;i<words.length;i++){
    if (words[i].length>0){
        words[i]=words[i].charAt(0).toUpperCase()+words[i].slice(1).toLowerCase();
    }
    return words.join(" ")
   }
}
console.log(capital("hello world"));
