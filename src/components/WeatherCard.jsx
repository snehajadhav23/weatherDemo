const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { current, location } = weather;
  const iconUrl = current?.weather_icons?.[0] || '';

  return (
    <div className="weather-card">
      <div className="weather-card-header">
        <h2 className="weather-location">
          {location?.name}, {location?.country}
        </h2>
        <p className="weather-date">{location?.localtime}</p>
      </div>

      <div className="weather-main">
        <div className="weather-temp-section">
          <div className="weather-icon">
            {iconUrl ? (
              <img src={iconUrl} alt={current?.weather_descriptions?.[0] || 'Weather'} />
            ) : (
              <span className="weather-emoji">🌡️</span>
            )}
          </div>
          <div className="weather-temp">
            <span className="temp-value">{current?.temperature}°C</span>
            <span className="weather-desc">{current?.weather_descriptions?.[0]}</span>
          </div>
        </div>

        <div className="weather-details">
          <div className="weather-detail">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{current?.humidity}%</span>
          </div>
          <div className="weather-detail">
            <span className="detail-label">Wind Speed</span>
            <span className="detail-value">{current?.wind_speed} km/h</span>
          </div>
          <div className="weather-detail">
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">{current?.feelslike}°C</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
