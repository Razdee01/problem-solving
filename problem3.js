// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).
const palindrome=input=>{
    let reverse=""
    for(let i=input.length-1;i>=0;i--){
        reverse = reverse + input[i]; 
    }
   
  return reverse==input
}
console.log(palindrome("madam"));
