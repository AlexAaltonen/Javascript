'use strict';

// etsitään syöttölomake (form) html-sivulta
const tvFormElem = document.querySelector('#tvForm');

// tehdään syöttölomakkeelle tapahtumankäsittelijä
tvFormElem.addEventListener('submit', async function(evt) {

    // estetään oletustoiminto (action-parametri)
    evt.preventDefault();

    // etsitään käyttäjän antama hakusana lomakkeelta
    const hakuarvo = tvFormElem.querySelector('input[name=q]').value;

    // muodostetaan nettiin lähetettävä kysely
    // Huom: oltava backflash `...`, koska merkkijono sisältää muuttujan arvon
    const kysely = `https://api.tvmaze.com/search/shows?q=${hakuarvo}`;

    // begug, jos ei toimi. Onko datan hakulause oikein?
    // console.log(kysely);

    // haetaan data netin yli, virheherkkää koodia -> try - catch
    try {
        // haetaan data netistä, palauttaa Response-tyyppisen olion
        const response = await fetch(kysely);

        // muunnetaan Reponse-tyyppinen olio json-muotoon
        const data = await response.json();

        // tulostetaan saatu data konsoliin (F12 näppäin)
        console.log(data);
    }
    catch (error) {
        // tulostetaan virheen selitys
        console.log(error);
    }

});
