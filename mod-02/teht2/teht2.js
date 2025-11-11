/*
Write a program that asks the user for the number of participants. 
After this, the program asks for the names of all participants. 
Finally, the program prints the names of the participants on the web page in an ordered list (<ol>) in alphabetical order. 
(2p)

*/
'use strict';

const count = +prompt('Anna henkilöiden määrä');
const ihmiset = [];

for (let i = 1; i <= count; i++) {
  const ihminen = prompt('Kerro ihmisen nimi');
  ihmiset.push(ihminen);
}

ihmiset.sort();
for (let ihminen of ihmiset) {
  document.querySelector('#humans').innerHTML += `<li>${ihminen}</li>`;
}
