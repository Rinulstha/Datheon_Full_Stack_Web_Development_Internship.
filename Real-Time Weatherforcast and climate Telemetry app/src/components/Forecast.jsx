
import WeatherIcon from "./WeatherIcon";

export default function Forecast({ data }) {
  const days = Object.values(
    data.list.reduce((acc, item) => {
      const date = item.dt_txt.split(" ")[0];

      if (!acc[date]) acc[date] = [];

      acc[date].push(item);

      return acc;
    }, {})
  ).slice(0, 5);

  return (
    <section>
      <h2 className="mb-5 text-xl font-semibold">
        5-Day Forecast
      </h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {days.map((items) => {
          const forecast =
            items.find((item) =>
              item.dt_txt.includes("12:00:00")
            ) || items[Math.floor(items.length / 2)];

          return (
            <div
              key={forecast.dt}
              className="flex flex-col items-center rounded-2xl border border-white/15 bg-white/10 p-5 text-center transition hover:-translate-y-1 hover:bg-white/20"
            >
              <p className="text-sm text-white/60">
                {new Date(forecast.dt * 1000)
                  .toLocaleDateString("en-US", {
                    weekday: "short",
                  })}
              </p>

              <div className="my-5">
                <WeatherIcon
                  condition={forecast.weather[0].main}
                  size={42}
                />
              </div>

              <p className="text-2xl font-semibold">
                {Math.round(forecast.main.temp)}°
              </p>

              <p className="mt-2 text-xs capitalize text-white/60">
                {forecast.weather[0].description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
