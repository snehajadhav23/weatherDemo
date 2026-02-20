import { INDIAN_CITIES } from '../data/indianCities';

const IndiaCities = ({ onSelect, isLoading }) => {
  return (
    <div className="india-cities">
      <h3 className="india-cities-title">Cities in India</h3>
      <div className="india-cities-grid">
        {INDIAN_CITIES.map((city) => (
          <button
            key={city}
            type="button"
            className="india-city-btn"
            onClick={() => onSelect(city)}
            disabled={isLoading}
            title={`Get weather for ${city}`}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default IndiaCities;
