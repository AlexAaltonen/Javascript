'use strict';

const Form = document.querySelector('#query');
Form.addEventListener('submit', async function (event) {
  event.preventDefault();

  const code = document.querySelector('input[name = q]').ariaValueMax;
  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows/${code}`);
    const jsonData = await response.json();
    console.log(jsonData.name);
  } catch (error) {
    console.log(error.message);
  }
});
