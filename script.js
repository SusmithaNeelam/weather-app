document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("cityInput");
  const searchBtn = document.getElementById("searchBtn");
  const weatherResult = document.getElementById("weatherResult");
  const cityName = document.getElementById("cityName");
  const temperature = document.getElementById("temperature");
  const description = document.getElementById("description");
  const humidity = document.getElementById("humidity");
  const weatherIcon = document.getElementById("weatherIcon");
  const error = document.getElementById("error");
  const recentSearches = document.getElementById("recentSearches");

  const API_KEY = "305a34c51b5954081e06ab5f7f3f5a40"; // Replace with your OpenWeatherMap API key

  // Render recent searches on page load
  renderSearches();

  searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
      fetchWeather(city);
    }
  });

  cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && cityInput.value.trim()) {
      fetchWeather(cityInput.value.trim());
    }
  });

  async function fetchWeather(city) {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();

      // Update UI
      cityName.textContent = data.name;
      temperature.textContent = `Temperature: ${data.main.temp}°C`;
      description.textContent = data.weather[0].description;
      humidity.textContent = `Humidity: ${data.main.humidity}%`;
      weatherIcon.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
      weatherResult.classList.remove("hidden");
      error.classList.add("hidden");

      // Save the city to recent searches
      saveSearch(city);
      // Update recent searches display
      renderSearches();
    } catch (err) {
      error.textContent = err.message;
      error.classList.remove("hidden");
      weatherResult.classList.add("hidden");
    }
  }

  // Save city to local storage
  function saveSearch(city) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    if (!searches.includes(city)) {
      searches.push(city);
      localStorage.setItem("searches", JSON.stringify(searches));
    }
  }

  // Render recent searches
  function renderSearches() {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    recentSearches.innerHTML = searches
      .map((city) => `<li class="cursor-pointer hover:underline">${city}</li>`)
      .join("");

    // Add event listeners to each list item
    const searchItems = recentSearches.querySelectorAll("li");
    searchItems.forEach((item) => {
      item.addEventListener("click", () => {
        const city = item.textContent;
        fetchWeather(city);
      });
    });
  }
});
