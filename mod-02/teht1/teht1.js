/*
Write a program that prompts the user for five numbers and prints them in the reverse order they were entered (not reverse sorted). 
Print the result to the console.(2p)

    Save the numbers to an array, then use for-loop to iterate in reverse order.
    Do not use array.reverse() function


*/

'use strict';
const numerot = [];

for (let i = 1; i <= 5; i++) {
  const numero = +prompt('Anna numeroita');
  numerot.push(numero);
}

numerot.sort((a, b) => b - a);

console.log(numerot);
