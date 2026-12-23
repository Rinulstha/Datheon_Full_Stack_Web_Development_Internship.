
import WeatherIcon from "./WeatherIcon";

export default function CurrentWeather({ data, location }) {
  const condition = data.weather[0].main;

  const isNight =
    data.dt < data.sys.sunrise ||
    data.dt > data.sys.sunset;

  return (
    <section className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl md:flex md:items-center md:justify-between">

      <div>
        <p className="text-sm tracking-widest text-white/60">
          CURRENT WEATHER
        </p>

        <h2 className="mt-3 text-3xl font-semibold">
          {location.name}, {location.country}
        </h2>

        <p className="mt-2 capitalize text-white/70">
          {data.weather[0].description}
        </p>

        <div className="mt-5 flex items-start">
          <span className="text-8xl font-light">
            {Math.round(data.main.temp)}
          </span>
          <span className="mt-3 text-3xl">°C</span>
        </div>

        <p className="mt-3 text-white/70">
          Feels like {Math.round(data.main.feels_like)}°C
        </p>

        <p className="mt-2 text-sm text-white/60">
          H: {Math.round(data.main.temp_max)}° ·
          L: {Math.round(data.main.temp_min)}°
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center md:mt-0">
        <WeatherIcon
          condition={condition}
          night={isNight}
          size={120}
        />
        <p className="mt-4 text-xl">{condition}</p>
      </div>

    </section>
  );
}
