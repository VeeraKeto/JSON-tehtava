// Helsingin sää API
const url = "https://api.openweathermap.org/data/2.5/weather?id=658225&appid=665ecd56dfc08dbb50feb8b8f5034e28&lang=fi&units=metric";

// Näytetään kellonaika kun sivu ladattiin
let nyt = new Date();
let tunnit = nyt.getHours().toString().padStart(2, "0");
let minuutit = nyt.getMinutes().toString().padStart(2, "0");
document.getElementById("aika").innerHTML = "Sää kello " + tunnit + ":" + minuutit;

// Haetaan säätiedot
fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        naytaSaa(data);
    })
    .catch(function(error) {
        document.getElementById("saa").innerHTML = "Tietoa ei voitu hakea";
    });

function naytaSaa(data) {
    // Sää
    document.getElementById("saa").innerHTML = data.weather[0].description;

    // Lämpötila
    document.getElementById("lampotila").innerHTML = data.main.temp + " °C";

    // Tuuli
    document.getElementById("tuuli").innerHTML = data.wind.speed + " m/s";

    // Kuvake
    let icon = data.weather[0].icon;
    let iconUrl = "https://openweathermap.org/img/wn/" + icon + "@2x.png";

    document.getElementById("kuva").innerHTML =
        `<img src="${iconUrl}" alt="Sääkuvake">`;
}