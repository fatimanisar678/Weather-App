
const apiKey = "eda6630da692515f26fe2ec8f5b34d34"; 

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherCard = document.getElementById("weatherCard");

  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();

    
    document.getElementById("cityName").textContent = data.name;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;

    weatherCard.style.display = "block";
  } catch (error) {
    alert(error.message);
  }
}
