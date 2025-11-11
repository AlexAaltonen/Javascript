/*
Write a program that asks for the names of six dogs. 
The program prints dog names to unordered list <ul> in reverse alphabetical order. 
(2p)

*/

'use strict';

const koirat = [];

for (let i = 1; i <= 6; i++) {
  const koira = prompt('Mikä on koiran nimi');
  koirat.push(koira);
}
console.log(koirat);
koirat.sort();
console.log(koirat);
koirat.reverse();
console.log(koirat);

document.querySelector('#id').innerHTML = `Koirien nimet ovat:`;

for (let koira of koirat) {
  document.querySelector('#koira').innerHTML += `<li>${koira}</li>`;
}
