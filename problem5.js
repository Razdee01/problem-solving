// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.
const duplicate=input=>{
    let arr=[]
    for (let i = 0; i < input.length; i++) {
      if (!arr.includes(input[i])) {
        arr.push(input[i]);
      }
    }
    return arr
}
console.log(duplicate([1,2,3,3,4]));
