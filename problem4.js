// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.
const maximum=input=>{
   let max=[input[0]]
    for (let i = 1; i < input.length; i++) {
        
      if (input[i] > max) {
         max=input[i]
      }
   
    }
    return max

}
console.log(maximum([1,2,3,4,5]));
