
import {
  Droplets,
  Wind,
  Gauge,
  Eye,
  Sunrise,
  Sunset,
} from "lucide-react";

export default function WeatherDetails({ data }) {
  const details = [
    {
      label: "Humidity",
      value: `${data.main.humidity}%`,
      icon: Droplets,
    },
    {
      label: "Wind Speed",
      value: `${data.wind.speed} m/s`,
      icon: Wind,
    },
    {
      label: "Pressure",
      value: `${data.main.pressure} hPa`,
      icon: Gauge,
    },
    {
      label: "Visibility",
      value: `${(data.visibility / 1000).toFixed(1)} km`,
      icon: Eye,
    },
    {
      label: "Sunrise",
      value: new Date(data.sys.sunrise * 1000)
        .toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      icon: Sunrise,
    },
    {
      label: "Sunset",
      value: new Date(data.sys.sunset * 1000)
        .toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      icon: Sunset,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {details.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-lg transition hover:bg-white/20"
        >
          <div className="flex items-center gap-2 text-white/60">
            <Icon size={19} />
            <span className="text-sm">{label}</span>
          </div>

          <p className="mt-5 text-2xl font-semibold">
            {value}
          </p>
        </div>
      ))}
    </div>
  );
}
