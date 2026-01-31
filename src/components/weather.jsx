import { useState } from "react";
import "./weather.css";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // NEW

  async function fetchWeather() {
    if (!city) return;

    setLoading(true);        // START loading
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=477f1d50e1c34e2e9e043011251003&q=${city}&days=7&aqi=yes`
      );
      const data = await response.json();

      if (data.error) {
        setError(data.error.message);
      } else {
        setWeather(data);
        setCity("");          // RESET input after success
      }
    } catch (err) {
      setError("Failed to fetch weather data");
    } finally {
      setLoading(false);     // STOP loading
    }
  }

  return (
    <div className="weather-app">
      <h1>Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={function (e) {
            setCity(e.target.value);
          }}
        />
        <button onClick={fetchWeather} disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </div>

      {loading && <p className="loading">Fetching weather data...</p>}

      {error && <p className="error">{error}</p>}

      {weather && (
        <div>
          <h2>
            {weather.location.name}, {weather.location.country}
          </h2>

          <div className="current-weather">
            <img src={weather.current.condition.icon} alt="weather" />
            <h3>{weather.current.temp_c} °C</h3>
            <p>{weather.current.condition.text}</p>
            <p>Humidity: {weather.current.humidity}%</p>
            <p>Wind: {weather.current.wind_kph} km/h</p>
            <p>
              AQI (PM2.5):{" "}
              {weather.current.air_quality.pm2_5.toFixed(1)}
            </p>
          </div>

          <h3>7 Day Forecast</h3>
          <div className="forecast">
            {weather.forecast.forecastday.map(function (day) {
              return (
                <div className="forecast-day" key={day.date}>
                  <p>{day.date}</p>
                  <img src={day.day.condition.icon} alt="" />
                  <p>{day.day.avgtemp_c} °C</p>
                  <p>{day.day.condition.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
