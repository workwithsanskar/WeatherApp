const cityInput = document.getElementById("city-input");
const searchBtn = document.querySelector(".search-btn");

const countryTxt = document.querySelector(".country-txt");
const currentDateTxt = document.querySelector(".current-date-txt");
const tempTxt = document.querySelector(".temp-txt");
const conditionTxt = document.querySelector(".condition-txt");
const humidityTxt = document.querySelector(".humidity-value-txt");
const windTxt = document.querySelector(".wind-value-txt");
const weatherImg = document.querySelector(".weather-summary-img");

const forecastContainer = document.querySelector(".forecast-items-container");

const sectionWeather = document.querySelector(".weather-info");
const sectionSearch = document.querySelector(".search-city");
const sectionNotFound = document.querySelector(".not-found");

  const weatherData = {
    Nagpur: {
      temp: 26,
      condition: "Clouds",
      humidity: 55,
      wind: 2,
      forecast: [
        { date: "17 Sep", temp: 27, condition: "Clouds" },
        { date: "18 Sep", temp: 28, condition: "Rain" },
        { date: "19 Sep", temp: 29, condition: "Clear" },
        { date: "20 Sep", temp: 30, condition: "Clouds" },
        { date: "21 Sep", temp: 28, condition: "Thunderstorm" },
      ],
    },
    Delhi: {
      temp: 32,
      condition: "Clear",
      humidity: 40,
      wind: 4,
      forecast: [
        { date: "17 Sep", temp: 33, condition: "Clear" },
        { date: "18 Sep", temp: 35, condition: "Clear" },
        { date: "19 Sep", temp: 34, condition: "Clouds" },
        { date: "20 Sep", temp: 32, condition: "Rain" },
        { date: "21 Sep", temp: 31, condition: "Clouds" },
      ],
    },
    Mumbai: {
      temp: 30,
      condition: "Rain",
      humidity: 75,
      wind: 5,
      forecast: [
        { date: "17 Sep", temp: 29, condition: "Rain" },
        { date: "18 Sep", temp: 30, condition: "Clouds" },
        { date: "19 Sep", temp: 31, condition: "Clouds" },
        { date: "20 Sep", temp: 32, condition: "Clear" },
        { date: "21 Sep", temp: 31, condition: "Rain" },
      ],
    },
    Bangalore: {
      temp: 25,
      condition: "Clouds",
      humidity: 65,
      wind: 3,
      forecast: [
        { date: "17 Sep", temp: 26, condition: "Clouds" },
        { date: "18 Sep", temp: 27, condition: "Rain" },
        { date: "19 Sep", temp: 26, condition: "Rain" },
        { date: "20 Sep", temp: 27, condition: "Clouds" },
        { date: "21 Sep", temp: 28, condition: "Clear" },
      ],
    },
    Chennai: {
      temp: 33,
      condition: "Clear",
      humidity: 70,
      wind: 4,
      forecast: [
        { date: "17 Sep", temp: 34, condition: "Clear" },
        { date: "18 Sep", temp: 33, condition: "Clouds" },
        { date: "19 Sep", temp: 32, condition: "Rain" },
        { date: "20 Sep", temp: 33, condition: "Clear" },
        { date: "21 Sep", temp: 34, condition: "Clear" },
      ],
    },
    Kolkata: {
      temp: 29,
      condition: "Rain",
      humidity: 80,
      wind: 3,
      forecast: [
        { date: "17 Sep", temp: 30, condition: "Rain" },
        { date: "18 Sep", temp: 31, condition: "Clouds" },
        { date: "19 Sep", temp: 32, condition: "Clear" },
        { date: "20 Sep", temp: 31, condition: "Clouds" },
        { date: "21 Sep", temp: 30, condition: "Rain" },
      ],
    },
    Hyderabad: {
      temp: 28,
      condition: "Clouds",
      humidity: 60,
      wind: 2,
      forecast: [
        { date: "17 Sep", temp: 29, condition: "Clouds" },
        { date: "18 Sep", temp: 30, condition: "Clear" },
        { date: "19 Sep", temp: 31, condition: "Clear" },
        { date: "20 Sep", temp: 30, condition: "Clouds" },
        { date: "21 Sep", temp: 29, condition: "Rain" },
      ],
    },
    Pune: {
      temp: 26,
      condition: "Rain",
      humidity: 70,
      wind: 3,
      forecast: [
        { date: "17 Sep", temp: 27, condition: "Rain" },
        { date: "18 Sep", temp: 28, condition: "Clouds" },
        { date: "19 Sep", temp: 29, condition: "Clear" },
        { date: "20 Sep", temp: 28, condition: "Clouds" },
        { date: "21 Sep", temp: 27, condition: "Rain" },
      ],
    },
    Jaipur: {
      temp: 31,
      condition: "Clear",
      humidity: 45,
      wind: 3,
      forecast: [
        { date: "17 Sep", temp: 32, condition: "Clear" },
        { date: "18 Sep", temp: 33, condition: "Clear" },
        { date: "19 Sep", temp: 34, condition: "Clouds" },
        { date: "20 Sep", temp: 33, condition: "Clear" },
        { date: "21 Sep", temp: 32, condition: "Clear" },
      ],
    },
    Lucknow: {
      temp: 30,
      condition: "Clouds",
      humidity: 55,
      wind: 2,
      forecast: [
        { date: "17 Sep", temp: 31, condition: "Clouds" },
        { date: "18 Sep", temp: 32, condition: "Clear" },
        { date: "19 Sep", temp: 33, condition: "Clear" },
        { date: "20 Sep", temp: 32, condition: "Clouds" },
        { date: "21 Sep", temp: 31, condition: "Rain" },
      ],
    },
    Ahmedabad: {
      temp: 34,
      condition: "Clear",
      humidity: 50,
      wind: 4,
      forecast: [
        { date: "17 Sep", temp: 35, condition: "Clear" },
        { date: "18 Sep", temp: 36, condition: "Clear" },
        { date: "19 Sep", temp: 35, condition: "Clouds" },
        { date: "20 Sep", temp: 34, condition: "Clear" },
        { date: "21 Sep", temp: 33, condition: "Clear" },
      ],
    },
    Bhopal: {
      temp: 27,
      condition: "Clouds",
      humidity: 60,
      wind: 2,
      forecast: [
        { date: "17 Sep", temp: 28, condition: "Clouds" },
        { date: "18 Sep", temp: 29, condition: "Rain" },
        { date: "19 Sep", temp: 30, condition: "Clear" },
        { date: "20 Sep", temp: 29, condition: "Clouds" },
        { date: "21 Sep", temp: 28, condition: "Rain" },
      ],
    },
    Surat: {
      temp: 32,
      condition: "Rain",
      humidity: 75,
      wind: 5,
      forecast: [
        { date: "17 Sep", temp: 31, condition: "Rain" },
        { date: "18 Sep", temp: 32, condition: "Clouds" },
        { date: "19 Sep", temp: 33, condition: "Clear" },
        { date: "20 Sep", temp: 32, condition: "Clouds" },
        { date: "21 Sep", temp: 31, condition: "Rain" },
      ],
    },
    Patna: {
      temp: 29,
      condition: "Clouds",
      humidity: 70,
      wind: 3,
      forecast: [
        { date: "17 Sep", temp: 30, condition: "Clouds" },
        { date: "18 Sep", temp: 31, condition: "Rain" },
        { date: "19 Sep", temp: 30, condition: "Rain" },
        { date: "20 Sep", temp: 31, condition: "Clouds" },
        { date: "21 Sep", temp: 32, condition: "Clear" },
      ],
    },
    Chandigarh: {
      temp: 28,
      condition: "Clear",
      humidity: 50,
      wind: 3,
      forecast: [
        { date: "17 Sep", temp: 29, condition: "Clear" },
        { date: "18 Sep", temp: 30, condition: "Clear" },
        { date: "19 Sep", temp: 31, condition: "Clouds" },
        { date: "20 Sep", temp: 30, condition: "Clear" },
        { date: "21 Sep", temp: 29, condition: "Clear" },
      ],
    },
};
  
function showSection(section) {
  sectionWeather.style.display = (section === "weather") ? "flex" : "none";
  sectionSearch.style.display = (section === "search") ? "flex" : "none";
  sectionNotFound.style.display = (section === "notfound") ? "flex" : "none";
}

function renderWeather(city,data) {
  countryTxt.textContent = city;
  currentDateTxt.textContent = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
  tempTxt.textContent = `${data.temp} ℃`;
  humidityTxt.textContent = `${data.humidity} %`;
  conditionTxt.textContent = data.condition;
  windTxt.textContent = `${data.wind} m/s`;

  // change the image
  let icon = "clouds.svg";
  if (data.condition === "clear") {
    icon = "clear.svg";
  } else if (data.condition === "Rain") {
    icon = "rain.svg";
  } else if (data.condition === "Thunderstrom") {
    icon = "thunderstrom.svg";
  }
  weatherImg.src = `assets/weather/${icon}`;

  // forecast
  forecastContainer.innerHTML = "";
  data.forecast.forEach((f) => {
    const div = document.createElement("div");
    div.className = "forecast-item";
    div.innerHTML = `
      <h5 class="forecast-item-date regular-txt">${f.date}</h5>
      <img src="assets/weather/${icon}" class="forecast-item-img">
      <h5 class="forecast-item-temp">${f.temp} ℃</h5>
    `;
    forecastContainer.appendChild(div);
  });
}


function searchCity() {
  const city = cityInput.value.trim();
  if (city === "") {
    showSection("search");
    return;
  }
  if (weatherData[city]) {
    renderWeather(city, weatherData[city]);
    showSection("weather");
  } else {
    showSection("notfound");
  }
}

searchBtn.addEventListener("click", searchCity);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchCity();
  }
})

showSection("search");