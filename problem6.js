// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.
const total=input=>{
    let sum=0
    for(let i=0;i<input.length;i++){
        sum=sum+input[i]
    }
    return sum
}
console.log(total([1,2,3]));
