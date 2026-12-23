
import { useEffect, useState } from "react";
import {
  Search,
  CloudSun,
  LoaderCircle,
  RefreshCw,
  MapPin,
} from "lucide-react";

import { getWeatherByCity } from "./services/weatherService";
import CurrentWeather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import Forecast from "./components/Forecast";

export default function App() {
  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (cityName) => {
    if (!cityName.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const result = await getWeatherByCity(cityName);

      setWeather(result);
      setCity(result.location.name);
      setSearch("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  let ignore = false;

  const loadInitialWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getWeatherByCity("Kathmandu");

      if (!ignore) {
        setWeather(result);
        setCity(result.location.name);
      }
    } catch (err) {
      if (!ignore) {
        setError(err.message);
      }
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  };

  loadInitialWeather();

  return () => {
    ignore = true;
  };
}, []);

  const getBackground = () => {
    if (!weather) return "from-slate-950 to-blue-950";

    const condition = weather.current.weather[0].main;
    const current = weather.current;

    const isNight =
      current.dt < current.sys.sunrise ||
      current.dt > current.sys.sunset;

    if (isNight) {
      return "from-slate-950 via-indigo-950 to-slate-900";
    }

    if (condition === "Clear") {
      return "from-sky-500 via-blue-600 to-indigo-700";
    }

    if (["Rain", "Drizzle", "Thunderstorm"].includes(condition)) {
      return "from-slate-700 via-blue-950 to-slate-900";
    }

    if (condition === "Clouds") {
      return "from-slate-500 via-slate-700 to-indigo-950";
    }

    if (condition === "Snow") {
      return "from-sky-300 via-slate-500 to-blue-900";
    }

    return "from-slate-800 via-blue-950 to-slate-900";
  };

  return (
    <main
      className={`min-h-screen bg-gradient-to-br ${getBackground()} px-4 py-8 text-white transition-all duration-1000 sm:px-8`}
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CloudSun size={35} />

            <div>
              <h1 className="text-xl font-bold tracking-wider">
                SKYCAST
              </h1>
              <p className="text-xs text-white/60">
                LIVE WEATHER TELEMETRY
              </p>
            </div>
          </div>

          <span className="flex items-center gap-2 text-xs text-white/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            WEATHER MONITORING
          </span>
        </header>

        {/* Search */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchWeather(search);
          }}
          className="mb-8 flex gap-3"
        >
          <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 backdrop-blur-lg">
            <Search size={20} className="text-white/60" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search any city worldwide..."
              className="w-full bg-transparent py-4 outline-none placeholder:text-white/50"
            />
          </div>

          <button
            disabled={loading}
            className="rounded-2xl bg-white px-6 font-semibold text-slate-900 hover:bg-sky-100 disabled:opacity-50"
          >
            {loading ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              "Search"
            )}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-300/30 bg-red-500/15 p-4 text-red-100">
            {error}
            <button
              onClick={() => setError("")}
              className="ml-4 underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && !weather && (
          <div className="flex min-h-80 flex-col items-center justify-center">
            <LoaderCircle size={45} className="animate-spin" />
            <p className="mt-4 text-white/70">
              Fetching weather data...
            </p>
          </div>
        )}

        {/* Dashboard */}
        {weather && (
          <div className={loading ? "opacity-50" : ""}>
            <div className="mb-5 flex items-center justify-between">
              <p className="flex items-center gap-2 text-white/70">
                <MapPin size={16} />
                Weather Overview
              </p>

              <button
                onClick={() => fetchWeather(city)}
                disabled={loading}
                className="flex items-center gap-2 text-sm text-white/70 hover:text-white"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>

            <CurrentWeather
              data={weather.current}
              location={weather.location}
            />

            <section className="mt-8">
              <h2 className="mb-5 text-xl font-semibold">
                Weather Details
              </h2>
              <WeatherDetails data={weather.current} />
            </section>

            <section className="mt-10">
              <Forecast data={weather.forecast} />
            </section>
          </div>
        )}

        <footer className="mt-12 border-t border-white/15 py-6 text-center text-sm text-white/50">
          Weather data provided by OpenWeatherMap
        </footer>
      </div>
    </main>
  );
}
