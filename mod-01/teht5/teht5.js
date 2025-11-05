/*Write a program that asks the user to enter a year and notifies the user whether the input year is a leap year. 
A year is a leap year if it is divisible by four. 
However, years divisible by 100 are leap years only if they are also divisible by 400. 
Print the result on the HTML document. (3p)

vuosi on karkkaus vuosi jos se on jaollinen neljällä sadalla mutta ei ole jaollinen sadalla ja jos se on jaollinen nejällä
*/

const vuosi = +prompt('kirjoita vuosinumero');

function onko_karkausvuosi(vuosi) {
  return vuosi % 400 === 0 || (vuosi % 4 === 0 && vuosi % 100 !== 0);
}

if (onko_karkausvuosi(vuosi)) {
  document.querySelector('#target').innerHTML = `Vuosi on karkausvuosi`;
} else {
  document.querySelector('#target').innerHTML = `Vuosi ei ole karkausvuosi`;
}
