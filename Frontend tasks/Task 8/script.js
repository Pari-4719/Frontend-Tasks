const apiKey = "YOUR_API_KEY_HERE"; // Replace with your API key
const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("weatherResult");
const errorMsg = document.getElementById("errorMsg");

async function getWeather() {
    const city = document.getElementById("city").value.trim();

    if (city === "") {
        errorMsg.textContent = "⚠️ City name cannot be empty!";
        resultDiv.innerHTML = "";
        return;
    }

    searchBtn.disabled = true;
    errorMsg.textContent = "Loading...";
    resultDiv.innerHTML = "";

    try {
        const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(apiURL);
        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        resultDiv.innerHTML = `
            🌍 <strong>${data.name}</strong><br>
            🌡 Temperature: <strong>${data.main.temp}°C</strong><br>
            💧 Humidity: <strong>${data.main.humidity}%</strong><br>
            🌥 Condition: <strong>${data.weather[0].description}</strong>
        `;
        errorMsg.textContent = "";
    } catch (error) {
        errorMsg.textContent = "❌ " + error.message;
    } finally {
        searchBtn.disabled = false;
    }
}

searchBtn.addEventListener("click", getWeather);