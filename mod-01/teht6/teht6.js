const kysely = confirm('Haluatko laskea numeron neliön');

if (kysely) {
  const numero = +prompt('Kirjoita numero');
  if (numero < 0) {
    document.querySelector(
      '#negatiivinen'
    ).innerHTML = `Numero ei saa olla negatiivinen`;
  } else {
    neliojuuri = Math.sqrt(numero);
    document.querySelector(
      `#neliojuuri`
    ).innerHTML = `Lukusi neliöjuuri on ${neliojuuri}`;
  }
} else {
  document.querySelector('#cancel').innerHTML = `Ei sitten`;
}
