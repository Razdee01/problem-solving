// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.
function factorial(input) {
    let result = 1;
    
    for (let i = 1; i <= input; i++) {
        result = result * i;
    }
    
    return result;
}

console.log(factorial(5));  
