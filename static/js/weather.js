let currentCity = "Chennai";

async function fetchWeather() {
  document.getElementById("loading").style.display = "block";
  document.getElementById("weather-data").style.display = "none";

  try {
    let res = await fetch(`/api/weather/${currentCity}`);
    let data = await res.json();

    if (data.error) {
      document.getElementById("cityName").textContent = "❌ " + data.error;
      document.getElementById("status").textContent = "";
      document.getElementById("temp").textContent = "-";
      document.getElementById("humidity").textContent = "-";
    } else {
      document.getElementById("cityName").textContent = data.city;
      document.getElementById("status").textContent = data.status;
      document.getElementById("temp").textContent = data.temperature;
      document.getElementById("humidity").textContent = data.humidity;
    }

    document.getElementById("loading").style.display = "none";
    document.getElementById("weather-data").style.display = "block";
  } catch (err) {
    console.error("Error fetching weather:", err);
  }
}

function updateCity() {
  let input = document.getElementById("cityInput").value.trim();
  if (input) {
    currentCity = input;
    fetchWeather();
  }
}

fetchWeather();

setInterval(fetchWeather, 10000);
