// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.
const even=input=>{
    result=[]
    for(i=0;i<input.length;i++){
        if(input[i]%2==0){
            result.push(input[i])
        }
    }
    return result
}
console.log(even([1,2,3,4,5,6]));
