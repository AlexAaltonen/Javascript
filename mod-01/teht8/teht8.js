const alkuvuosi = +prompt('Anna alkuvuosi');
const loppuvuosi = +prompt('Anna loppuvuosi');

for (let vuosi = alkuvuosi; vuosi <= loppuvuosi; vuosi++) {
  if ((vuosi % 4 === 0 && vuosi % 100 !== 0) || vuosi % 400 === 0) {
    document.querySelector('#vuosi').innerHTML += `<li>${vuosi}</li>`;
  }
}
