

const prompt = require("prompt-sync")();
const geocode = require("./data1/geocode");
const forecast = require("./data1/forecast");

const country = prompt("Enter country name: ");


geocode(country, (err, geoData) => {

  if (err) {
    console.log("Error:", err);
    return;
  }

  forecast(geoData.lat, geoData.lon, (err, weatherData) => {

    if (err) {
      console.log("Error:", err);
      return;
    }
    console.log("========================");
    console.log("Temperature:", weatherData.temp + " °C");
    console.log("Latitude:", weatherData.latitude);
    console.log("Longitude:", weatherData.longitude);
 
  });

});
  