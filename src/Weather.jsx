import { useState, useEffect } from 'react';

function Weather() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Chicago");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "e9a18b3eebae423a8827e4ba2219a90f";

  // ================================
  // FETCH WEATHER
  // ================================

  async function fetchWeather(cityName) {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=imperial`
      );

      if (!response.ok) throw new Error("City not found");

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ================================
  // RUN ON LOAD
  // ================================

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchWeather(city);
  }, []);

  // ================================
  // HANDLE SEARCH
  // ================================

  function handleSearch() {
    if (input.trim() === "") return;
    setCity(input);
    fetchWeather(input);
    setInput("");
  }

  // ================================
  // RENDER
  // ================================

  return (
    <div style={{
      background: "#1a1a2e",
      border: "1px solid #6ee7b7",
      borderRadius: "12px",
      padding: "32px",
      marginBottom: "16px",
      color: "#e2e8f0"
    }}>
      <h2 style={{ color: "#6ee7b7", marginBottom: "16px" }}>
        🌤️ Weather App
      </h2>

      {/* Search Bar */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Enter a city..."
          style={{
            flex: 1,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(110,231,183,0.3)",
            borderRadius: "8px",
            padding: "10px 16px",
            color: "#e2e8f0",
            fontSize: "14px",
            outline: "none"
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            background: "#6ee7b7",
            color: "#0f0f1a",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            fontWeight: "700",
            cursor: "pointer"
          }}
        >
          Search 🔍
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <p style={{ color: "#94a3b8" }}>Fetching weather... ⏳</p>
      )}

      {/* Error State */}
      {error && (
        <p style={{ color: "#ff6b6b" }}>❌ {error}</p>
      )}

      {/* Weather Data */}
      {weather && !loading && (
        <div>
          <h3 style={{ fontSize: "24px", marginBottom: "8px" }}>
            {weather.name}, {weather.sys.country}
          </h3>
          <div style={{
            fontSize: "64px",
            fontWeight: "700",
            color: "#6ee7b7",
            lineHeight: "1",
            marginBottom: "8px"
          }}>
            {Math.round(weather.main.temp)}°F
          </div>
          <p style={{
            color: "#94a3b8",
            textTransform: "capitalize",
            marginBottom: "20px"
          }}>
            {weather.weather[0].description}
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px"
          }}>
            <div style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: "8px",
              padding: "12px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "20px" }}>💧</div>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>Humidity</div>
              <div style={{ color: "#6ee7b7", fontWeight: "600" }}>
                {weather.main.humidity}%
              </div>
            </div>
            <div style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: "8px",
              padding: "12px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "20px" }}>💨</div>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>Wind</div>
              <div style={{ color: "#6ee7b7", fontWeight: "600" }}>
                {Math.round(weather.wind.speed)} mph
              </div>
            </div>
            <div style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: "8px",
              padding: "12px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "20px" }}>🌡️</div>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>Feels Like</div>
              <div style={{ color: "#6ee7b7", fontWeight: "600" }}>
                {Math.round(weather.main.feels_like)}°F
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;