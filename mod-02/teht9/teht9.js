/*
Write a function called even(), which receives an array containing numbers as a parameter. The function returns a second (usually smaller) array which has the even numbers of the original array. The function must not make changes to the original array. (3p)

    Example: In a three-item array, there are items 2, 7 and 4. The function returns a two-item array with items 2 and 4.
    Print both the original array and the new array to the console in the main program after you have called the function.
    You can hard code the array, no need for prompt().

*/

'use strict';

function even(numbers) {
  const evenNumbers = [];
  for (let number of numbers) {
    if (number % 2 === 0) {
      everNumbers.push(number);
    }
  }
  return evenNumbers;
}
const numerot = [12, 2, 3, 1, 31, 42, 55, 16];

const result = even(numerot);

console.log('Alkuperäinen', numerot);
console.log('Muutettu', result);
