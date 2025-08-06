//Copy the given array into another array so that changing the copy does not affect the original.Change the first element of the copied array to 99.
const numbers=[1,2,3]
const com=[];
for(const product of numbers)
{
    com.push(product)
}
com[0]=99;
console.log(numbers)
console.log(com)
