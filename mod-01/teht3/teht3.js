const numero1 = +prompt('Kirjoita numero 1');

const numero2 = +prompt('Kirjoita numero 2');

const numero3 = +prompt('Kirjoita numero 3');

const tulo = numero1 * numero2 * numero3;

const summa = numero1 + numero2 + numero3;

const keskiarvo = (numero1 + numero2 + numero3) / 3;

document.querySelector('#tulo').innerHTML = `Numeroiden tulo on: ${tulo}`;

document.querySelector('#summa').innerHTML = `Numeroiden summa on: ${summa}`;

document.querySelector(
  '#keskiarvo'
).innerHTML = `Numeroiden keskiarvo on: ${keskiarvo}`;
