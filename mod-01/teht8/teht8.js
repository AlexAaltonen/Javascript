const alkuvuosi = +prompt('Anna alkuvuosi');
const loppuvuosi = +prompt('Anna loppuvuosi');

for (let alkuvuosi = vuosi; i <= loppuvuosi; vuosi++)
  if ((vuosi % 4 === 0 && vuosi % 100 !== 0) || vuosi % 400 === 0) {
    document.querySelector('#vuosi').innerHTML = { vuosi };
  }
