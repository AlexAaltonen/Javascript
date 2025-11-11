let numero = +prompt('Kirjoita numero');
let alkuluku = true;

if (numero <= 1) {
  alkuluku = false;
} else {
  for (let i = 2; i <= Math.floor(Math.sqrt(numero)); i++) {
    if (numero % i === 0) {
      alkuluku = false;
    }
  }
}

if (alkuluku) {
  document.querySelector('#numero').innerHTML = `Numero ${numero} on alkuluku`;
} else {
  document.querySelector(
    '#numero'
  ).innerHTML = `Numero ${numero} ei ole alkuluku`;
}
