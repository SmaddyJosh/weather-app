import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./main.css";
// import TimeBar from "./time"; // Keeping this if you need it later

function WeatherApp() {
  // 1. State to hold the API data
  const [weather, setWeather] = useState(null);
  // 2. State to handle loading and errors
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // 3. State for the search bar
  const [city, setCity] = useState("London"); 
  const [searchInput, setSearchInput] = useState("");

  // 4. The Function to fetch data
  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // REPLACE 'YOUR_API_KEY' WITH THE KEY YOU COPIED IN STEP 1
      const apiKey = "454346e39c3e4d2a8d1191232251911"; 
      
      // Fetching 3 days of data (Free tier limit usually 3 days)
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 5. useEffect triggers the fetch whenever the 'city' state changes
  useEffect(() => {
    fetchWeatherData();
  }, [city]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput) {
      setCity(searchInput);
      setSearchInput(""); // Clear input after search
    }
  };

  // 6. Loading and Error States (Before data arrives)
  if (loading) return <div className="container"><p>Loading Weather...</p></div>;
  if (error) return <div className="container"><p style={{color:'red'}}>Error: {error}</p></div>;
  if (!weather) return null;

  // 7. Extracting data from the API structure to make JSX cleaner
  const current = weather.current;
  const location = weather.location;
  const forecastDays = weather.forecast.forecastday;
  // Hourly data from today (index 0)
  const hourlyData = forecastDays[0].hour; 

  // Helper to format time "2021-04-21 12:00" -> "12:00"
  const formatTime = (timeStr) => {
    return timeStr.split(" ")[1]; 
  };
  
  // Helper to get Day name from date
  const getDayName = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="container">
      <div className="card">
        
        {/* Search Bar Section */}
        <div className="search-box" style={{padding: "1rem"}}>
            <form onSubmit={handleSearch}>
                <input 
                    type="text" 
                    placeholder="Enter City..." 
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    style={{padding: "5px", borderRadius: "5px", border: "1px solid #ccc"}}
                />
                <button type="submit" style={{marginLeft: "5px"}}>Search</button>
            </form>
        </div>

        <header className="header">
          <div>
            <h2>{location.name}</h2>
            <p>{location.localtime.split(" ")[0]}</p> {/* Date */}
          </div>
          <div className="right">
            <p className="greeting">{location.country}</p>
            <p>{location.localtime.split(" ")[1]}</p> {/* Time */}
          </div>
        </header>

        <main className="main">
          <div className="left">
            <h1>{current.temp_c}°C</h1>
            <div className="details">
              <span>{current.wind_mph} mph</span>
              <span>{current.humidity}%</span>
            </div>
            <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                <img src={current.condition.icon} alt="weather icon" />
                <p className="condition">{current.condition.text}</p>
            </div>
          </div>
          
          <div className="right-info">
            <p className="temp">{current.temp_c}°C</p>
            <p className="temp">
              {current.wind_mph} mph | {current.humidity}%
            </p>
            <p className="sub">Feels like {current.feelslike_c}°C</p>
            <p className="condition">{current.condition.text}</p>
          </div>
        </main>

        <section className="hourly">
          <h3>Hourly Forecast (Today)</h3>
          <div className="hourly-grid">
            {/* Showing only a few hours (every 3rd hour) to fit space */}
            {hourlyData.filter((_, i) => i % 3 === 0).map((h, i) => (
              <div key={i} className="hour-card">
                <p className="hour">{formatTime(h.time)}</p>
                <img src={h.condition.icon} alt="icon" width="30" />
                <p className="hour-temp">{h.temp_c}°C</p>
                {/* <p className="hour-cond">{h.condition.text}</p> */}
              </div>
            ))}
          </div>
        </section>

        <section className="weekly">
          <h3>3-Day Forecast</h3>
          {forecastDays.map((f, i) => (
            <div key={i} className="day-card">
              <p className="day">{getDayName(f.date)}</p>
              <div style={{display:'flex', alignItems:'center'}}>
                <img src={f.day.condition.icon} alt="icon" width="30" />
                <p className="day-temp">{f.day.avgtemp_c}°C</p>
              </div>
              <p className="day-cond">{f.day.condition.text}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WeatherApp />
  </StrictMode>
);