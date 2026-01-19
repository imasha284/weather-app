

// Get elements from HTML
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const weatherModal = document.getElementById("weatherModal");
const closeBtn = document.getElementById("closeBtn");


const apiKey = "2dfb0bdce02f3c56894bd81c3c9d80c0";

// function to display weather info
function displayWeather(data) {
    weatherResult.innerHTML = `
        <h2>${data.name}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
        <p>${data.weather[0].description}</p>
        <p>🌡 ${data.main.temp} °C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
    `;
}

// When button is clicked
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }
    

    weatherModal.style.display = "flex";
    weatherResult.innerHTML = "<p>Loading<span id='dots'>...</span></p>";

    let dots = document.getElementById("dots");
    let count = 0;

    const loadingInterval = setInterval(() => {
        if (dots) {
            count = (count + 1) % 4;
            dots.innerText = ".".repeat(count);
        }
    }, 500);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            clearInterval(loadingInterval);

            if (data.cod !== 200) {
                weatherResult.innerHTML = "<p>❌ City not found</p>";
                return;
            }

            displayWeather(data);
        })
        .catch(() => {
            clearInterval(loadingInterval);
            weatherResult.innerHTML = "<p>⚠️ No internet connection</p>";
        });
});
//Press enter to search
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

closeBtn.addEventListener("click", () => {
    weatherModal.style.display = "none";
});






