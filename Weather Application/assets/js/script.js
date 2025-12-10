const apiKey = "d53dc5d04eb4e657f6fb43fa1209a754";  

async function getWeather() {
    let city = document.getElementById("cityInput").value;

    if (city.trim() === "") {
        showError("Please enter a city name");
        return;
    }

    document.getElementById("loader").style.display = "block";
    document.getElementById("weatherBox").innerHTML = "";

    try {
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        let response = await fetch(url);

        document.getElementById("loader").style.display = "none";

        if (!response.ok) {
            showError("Invalid city name. Try again.");
            return;
        }

        let data = await response.json();
        displayWeather(data);

    } catch (error) {
        document.getElementById("loader").style.display = "none";
        showError("Something went wrong. Check your network.");
    }
}

function displayWeather(data) {
    document.getElementById("weatherBox").innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Condition:</strong> ${data.weather[0].description}</p>
    `;
}

function showError(msg) {
    document.getElementById("weatherBox").innerHTML =
        `<p class="error">${msg}</p>`;
}
