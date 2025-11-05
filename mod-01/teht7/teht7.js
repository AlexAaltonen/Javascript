const noppienmaara = +prompt('Kuinka monta nopaa heitetään');

let summa = 0;
let heitot = 0;
while (heitot < noppienmaara) {
  noppaluku = Math.floor(Math.random() * 6 + 1);
  summa = noppaluku + summa;
  heitot += 1;
}

document.querySelector('#summa').innerHTML = `Noppien summa on ${summa}`;
