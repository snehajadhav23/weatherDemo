/**
 * Maps Open-Meteo weather codes to readable descriptions
 */
const getWeatherDescription = (code) => {
  const codes = {
    0: 'Clear',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Foggy',
    51: 'Drizzle',
    53: 'Drizzle',
    55: 'Drizzle',
    61: 'Rain',
    63: 'Rain',
    65: 'Heavy Rain',
    71: 'Snow',
    73: 'Snow',
    75: 'Heavy Snow',
    80: 'Showers',
    81: 'Showers',
    82: 'Heavy Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm',
    99: 'Thunderstorm',
  };
  return codes[code] || 'Unknown';
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

const Forecast = ({ forecast }) => {
  if (!forecast?.daily) return null;

  const { daily } = forecast;
  const days = daily.time?.slice(0, 5) || [];

  return (
    <div className="forecast">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {days.map((dateStr, index) => (
          <div key={dateStr} className="forecast-day">
            <span className="forecast-date">{formatDate(dateStr)}</span>
            <span className="forecast-condition">
              {getWeatherDescription(daily.weathercode?.[index] ?? 0)}
            </span>
            <div className="forecast-temps">
              <span className="forecast-max">{Math.round(daily.temperature_2m_max?.[index] ?? 0)}°</span>
              <span className="forecast-min">{Math.round(daily.temperature_2m_min?.[index] ?? 0)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
