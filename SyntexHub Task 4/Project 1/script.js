const apiKey = "PASTE_YOUR_REAL_API_KEY_HERE";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusText = document.getElementById("status");

const card = document.getElementById("weatherCard");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const icon = document.getElementById("icon");

searchBtn.addEventListener("click", searchWeather);
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchWeather();
});

async function searchWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    showError("Please enter a city name.");
    return;
  }

  showLoading();

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${apiKey}`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found.");
      }
      if (response.status === 401) {
        throw new Error("Invalid API key.");
      }
      throw new Error("Unable to fetch weather data.");
    }

    const data = await response.json();
    updateUI(data);

  } catch (error) {
    showError(error.message);
  }
}

function updateUI(data) {
  cityName.innerText = `${data.name}, ${data.sys.country}`;
  temp.innerText = `${Math.round(data.main.temp)} °C`;
  humidity.innerText = `Humidity: ${data.main.humidity}%`;

  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  icon.alt = data.weather[0].description;

  statusText.innerText = "";
  card.classList.remove("hidden");
}

function showLoading() {
  statusText.innerText = "Fetching weather data...";
  card.classList.add("hidden");
}

function showError(message) {
  statusText.innerText = message;
  card.classList.add("hidden");
}
