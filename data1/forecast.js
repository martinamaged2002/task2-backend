const request = require("request");
const forecast = (lat, lon, callback) => {
  // const WEATHER_KEY = "dbd1a1712cb648638a522346261602";
  const weatherURL =
    "http://api.weatherapi.com/v1/current.json?key=dbd1a1712cb648638a522346261602&q="+ lat +"," +lon;

  request({ url: weatherURL, json: true }, (error, response) => {

    if (error) {
      callback("Network error in Weather service", undefined);
      return;
    }

    if (response.body.error) {
      callback(response.body.error.message, undefined);
      return;
    }

    callback(undefined, {
      temp: response.body.current.temp_c,
      latitude: response.body.location.lat,
      longitude: response.body.location.lon,
    });
  });
};

      module.exports = forecast
  
  