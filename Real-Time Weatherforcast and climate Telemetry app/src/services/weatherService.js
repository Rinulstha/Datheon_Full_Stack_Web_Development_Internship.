
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";
const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

async function fetchJSON(url) {
  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Something went wrong."
    );
  }

  return data;
}

export async function getWeatherByCity(city) {
  if (!API_KEY) {
    throw new Error("OpenWeatherMap API key is missing.");
  }

  // 1. Find city coordinates
  const locations = await fetchJSON(
    `${GEO_URL}?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
  );

  if (!locations.length) {
    throw new Error("City not found. Please try another city.");
  }

  const { lat, lon, name, country, state } = locations[0];

  // 2. Fetch current weather and forecast simultaneously
  const params = `lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

  const [current, forecast] = await Promise.all([
    fetchJSON(`${WEATHER_URL}?${params}`),
    fetchJSON(`${FORECAST_URL}?${params}`),
  ]);

  return {
    location: { name, country, state },
    current,
    forecast,
  };
}
