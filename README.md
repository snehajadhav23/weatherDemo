# Weather App

A React + Vite weather application with current weather, 5-day forecast, and search history.

## Features

- **Current Weather** – Search by city name, view temperature, condition, humidity, wind speed, and weather icon
- **5-Day Forecast** – Min and max temperatures with weather conditions
- **Search History** – Stored in local storage, click any item to reload weather

## Tech Stack

- React 19 (functional components + hooks)
- Vite 7
- Fetch API for weather requests
- Weatherstack API (current weather)
- Open-Meteo API (5-day forecast, free)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and add your API key:

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_WEATHER_API_KEY=your_weatherstack_api_key
VITE_BASE_URL=https://api.weatherstack.com
```

Get a free API key at [weatherstack.com](https://weatherstack.com/).

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx
│   ├── WeatherCard.jsx
│   ├── Forecast.jsx
│   └── History.jsx
├── services/
│   └── weatherService.js
├── pages/
│   └── Home.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## API Notes

- **Current weather** uses Weatherstack; the free tier allows 100 requests/month.
- **5-day forecast** uses Open-Meteo (no API key required).
