//Use a for...of loop to concatenate all the elements of an array into a single string
var numbers = ['Tom', 'Tim', 'Tin', 'Tik']
let result = "";
for(let i=0;i<numbers.length;i++)
{
result=result+numbers[i];
}
console.log("'"+result+"'");