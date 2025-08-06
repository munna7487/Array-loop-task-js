//Reverse the words of a sentence. Only the position of the word will be reversed. check out the output
const statement = 'I am a hard working person';
let words = statement.split(" ");
let reversedWords = words.reverse();
console.log(reversedWords)
let result = reversedWords.join(" ");
console.log("'" + result + "'");