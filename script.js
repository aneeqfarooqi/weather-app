const apiKey = "c6903b644fb139074f468f3c4c8a471c";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

// ✅ Function to set background based on weather
function setWeatherBackground(condition, sunrise, sunset) {
  document.body.className = ""; // reset classes

  let now = Date.now() / 1000; // current time in seconds
  let isNight = now > sunset || now < sunrise;

  condition = condition.toLowerCase();

  if (isNight) {
    document.body.classList.add("night");
  } else if (condition.includes("cloud")) {
    document.body.classList.add("clouds");
  } else if (condition.includes("rain") || condition.includes("drizzle")) {
    document.body.classList.add("rain");
  } else if (condition.includes("snow")) {
    document.body.classList.add("snow");
  } else if (condition.includes("mist") || condition.includes("fog")) {
    document.body.classList.add("clouds");
  } else {
    document.body.classList.add("clear");
  }
}

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    var data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "*C";
    document.querySelector(".humidity").innerHTML = data.wind.speed + " km/h";

    // ✅ Set weather icon
    if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "assets/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src = "assets/clear.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "assets/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "assets/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "assets/mist.png";
    }

    // ✅ Set dynamic background
    setWeatherBackground(data.weather[0].main, data.sys.sunrise, data.sys.sunset);

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

// Load default city
checkWeather("New York");
