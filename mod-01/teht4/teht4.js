const nimi = prompt('Kirjoita nimesi');

function getrandomint(max) {
  return Math.floor(Math.random() * max);
}

const randomnumero = getrandomint(4) + 1;

switch (randomnumero) {
  case 1:
    document.querySelector('#luokka').innerHTML = `Kuulut luokkaan: Gryffindor`;

    break;

  case 2:
    document.querySelector('#luokka').innerHTML = `Kuulut luokkaan: Slytheri`;
    break;

  case 3:
    document.querySelector('#luokka').innerHTML = `Kuulut luokkaan: Hufflepuff`;
    break;

  case 4:
    document.querySelector('#luokka').innerHTML = `Kuulut luokkaan: Ravenclaw`;
    break;

  default:
    break;
}
