'use strict';

let numerot = [];
let numero;

do {
  numero = +prompt('Anna numero');
  numerot.push(numero);
  console.log(numero);
} while (numero !== 0);

numerot.sort((a, b) => b - a);

console.log(numerot);
