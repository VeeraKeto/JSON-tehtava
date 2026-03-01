function poke() {
    const pokeName = document.getElementById("pokemonName").value.toLowerCase();
    let name = document.getElementById("pokemonName").value;

    fetch(`https://pokeapi.co/api/v2/pokemon/${pokeName}`)
        .then(function(response) {
            return response.json();
        })
        .then(function(responseJson) {
            pokekuva(responseJson, name);
        })
        .catch(function(error) {
            document.getElementById("nimi").innerHTML = "Pokemonia ei löytynyt";
            document.getElementById("kuva2").innerHTML = "";
            document.getElementById("kaanna").innerHTML = "";
            document.getElementById("lisatiedot").innerHTML = "";
        });
}

function pokekuva(obj, name) {
    let pokeurl = obj.sprites.front_default;

    document.getElementById("kuva2").innerHTML = `<img src="${pokeurl}">`;
    document.getElementById("nimi").innerHTML = `<b>${name}</b>`;
    document.getElementById("pokemonName").value = "";

    // Näytetään KÄÄNNÄ-painike
    document.getElementById("kaanna").innerHTML =
        `<button onclick="kaanna('${obj.sprites.back_default}', '${obj.weight}', '${obj.height}', '${obj.types[0].type.name}')">Käännä</button>`;
}

function kaanna(backImg, weight, height, type) {
    // Näytetään selkäkuva
    document.getElementById("kuva2").innerHTML = `<img src="${backImg}">`;

    // Näytetään 3 lisäominaisuutta
    document.getElementById("lisatiedot").innerHTML = `
        <h3>Lisätietoja</h3>
        Paino: ${weight}<br>
        Korkeus: ${height}<br>
        Tyyppi: ${type}<br>
    `;
}