
// 1. Sample weather data (always stored in Celsius)
const sampleWeather = {
  city: "Puttur, AP",
  current: {
    tempC: 31,
    condition: "cloudy", // 'sunny', 'cloudy', or 'rain'
    humidity: 62,
    windKmh: 14
  },
  daily: [
    { date: "2026-12-14", condition: "sunny", highC: 33, lowC: 24 },
    { date: "2026-12-15", condition: "cloudy", highC: 31, lowC: 23 },
    { date: "2026-12-16", condition: "rain", highC: 29, lowC: 22 },
    { date: "2026-12-17", condition: "rain", highC: 28, lowC: 21 },
    { date: "2026-12-18", condition: "cloudy", highC: 30, lowC: 22 },
    { date: "2026-12-19", condition: "sunny", highC: 32, lowC: 23 },
    { date: "2026-12-20", condition: "sunny", highC: 34, lowC: 24 }
  ]
};

let unit = "C";

// Helper: Convert Celsius to Fahrenheit
function toFahrenheit(c) {
  return Math.round((c * 9) / 5 + 32);
}

// Helper: Format temperature in active unit
function formatTemp(tempC) {
  return unit === "C" ? `${Math.round(tempC)}°C` : `${toFahrenheit(tempC)}°F`;
}

// Helper: Format forecast card temperature
function formatShortTemp(tempC) {
  return unit === "C" ? `${Math.round(tempC)}°` : `${toFahrenheit(tempC)}°`;
}

// Helper: Return emoji based on weather condition
function getWeatherEmoji(condition) {
  const key = condition.toLowerCase();
  if (key === "sunny") return "☀️";
  if (key === "cloudy") return "⛅";
  if (key === "rain" || key === "rainy") return "🌧️";
  return "🌤️";
}

// Stretch Goal: Change page background based on current condition
function updateBackground(condition) {
  const key = condition.toLowerCase();
  if (key === "sunny") {
    document.body.style.background = "linear-gradient(135deg, #f6d365 0%, #fda085 100%)";
  } else if (key === "cloudy") {
    document.body.style.background = "linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)";
  } else if (key === "rain" || key === "rainy") {
    document.body.style.background = "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)";
  }
}

// 2. Render Current Weather section
function renderCurrent(data) {
  document.getElementById("city-name").textContent = data.city;
  document.getElementById("weather-condition").textContent =
    data.current.condition.charAt(0).toUpperCase() + data.current.condition.slice(1);
  document.getElementById("weather-icon").textContent = getWeatherEmoji(data.current.condition);
  document.getElementById("current-temp").textContent = formatTemp(data.current.tempC);
  document.getElementById("humidity").textContent = `${data.current.humidity}%`;
  document.getElementById("wind-speed").textContent = `${data.current.windKmh} km/h`;

  updateBackground(data.current.condition);
}

// 3. Render 7-Day Forecast cards using JavaScript
function renderForecast(days) {
  const forecastRow = document.getElementById("forecast
