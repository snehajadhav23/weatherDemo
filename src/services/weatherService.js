/**
 * Weather Service - API integration for current weather and forecast
 * Uses Weatherstack for current weather and Open-Meteo for 5-day forecast (free)
 */

const getCurrentWeather = async (city) => {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const baseUrl = import.meta.env.VITE_BASE_URL;

  if (!apiKey || !baseUrl) {
    throw new Error('Missing API configuration. Check .env file.');
  }

    const base = baseUrl.replace(/\/$/, '');
  const url = `${base}/current?access_key=${apiKey}&query=${encodeURIComponent(city)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch weather: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.info || data.error.message || 'Unable to fetch weather data');
  }

  return data;
};

/**
 * Get 5-day forecast using Open-Meteo API (free, no key required)
 * Uses lat/lon from Weatherstack response for consistency
 */
const getForecast = async (latitude, longitude) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&forecast_days=5`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch forecast: ${response.status}`);
  }

  const data = await response.json();
  return data;
};

export const weatherService = {
  getCurrentWeather,
  getForecast,
};
