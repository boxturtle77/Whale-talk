//variable to store input phase
const input =  "turpentine and turtles";

//variable to store an array of vowels
const vowels = ["a", "e", "i", "o", "u"];

//variable to store vowels from the input
let resultArray = [];

//loop to iterate through the input string
for (let i = 0; i < input.length; i++){

//Nested loop to iterate though the vowels array

   for(let j = 0; j < vowels.length; j++){

      if (input[i] === vowels[j]) {
      resultArray.push(vowels[j]);
      if (input[i] === 'e' || input[i] === 'u') {
        resultArray.push(vowels[j]);
      }
    }
  }   
}
    //Print the resultArray before formatting
        console.log(resultArray);

    //Print the resultArray after formatting
        console.log("The human talk translated to whale talk is:", resultArray.join("").toUpperCase());
   