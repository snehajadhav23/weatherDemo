import { useState, useEffect, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import Forecast from '../components/Forecast';
import History from '../components/History';
import IndiaCities from '../components/IndiaCities';
import LocationMap from '../components/LocationMap';
import { weatherService } from '../services/weatherService';

const HISTORY_STORAGE_KEY = 'weather-search-history';
const MAX_HISTORY_ITEMS = 10;

const getStoredHistory = () => {
  try {
    const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveHistory = (items) => {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Could not save history:', e);
  }
};

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(getStoredHistory);

  const addToHistory = useCallback((city) => {
    const normalized = city.trim();
    if (!normalized) return;

    setHistory((prev) => {
      const filtered = prev.filter((h) => h.toLowerCase() !== normalized.toLowerCase());
      const updated = [normalized, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      saveHistory(updated);
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    saveHistory([]);
  }, []);

  const fetchWeather = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    setWeather(null);
    setForecast(null);

    try {
      const data = await weatherService.getCurrentWeather(city);
      setWeather(data);
      addToHistory(city);

      const { lat, lon } = data?.location || {};
      if (lat != null && lon != null) {
        const forecastData = await weatherService.getForecast(lat, lon);
        setForecast(forecastData);
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, [addToHistory]);

  return (
    <main className="home">
      <header className="app-header">
        <h1 className="app-title">Weather App</h1>
        <SearchBar onSearch={fetchWeather} isLoading={loading} />
      </header>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <div className="content-grid">
        <section className="main-content">
          {loading && (
            <div className="loading" aria-busy="true">
              <div className="loading-spinner" />
              <p>Loading weather...</p>
            </div>
          )}

          {!loading && weather && (
            <>
              <WeatherCard weather={weather} />
              <LocationMap
                lat={weather.location?.lat}
                lon={weather.location?.lon}
                cityName={`${weather.location?.name}, ${weather.location?.country}`}
              />
              <Forecast forecast={forecast} />
            </>
          )}

          {!loading && !weather && !error && (
            <div className="empty-state">
              <span className="empty-icon">☀️</span>
              <p>Search for a city to see current weather and 5-day forecast</p>
            </div>
          )}

          <IndiaCities onSelect={fetchWeather} isLoading={loading} />
        </section>

        <aside className="sidebar">
          <History history={history} onSelect={fetchWeather} onClear={clearHistory} />
        </aside>
      </div>
    </main>
  );
};

export default Home;
