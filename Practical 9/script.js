const apiKey = "91c71f72a69a00408a62a63ff5361afa"; // Replace with your OpenWeatherMap API key

function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // AJAX using fetch
    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            console.log(error);
        });
}

function displayWeather(data) {
    const result = document.getElementById("result");

    if (data.cod !== 200) {
        result.innerHTML = "❌ City not found!";
        return;
    }

    result.innerHTML = `
        <h3>${data.name}</h3>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
    `;
}