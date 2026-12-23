
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
  Moon,
} from "lucide-react";

const icons = {
  Clear: Sun,
  Clouds: Cloud,
  Rain: CloudRain,
  Drizzle: CloudDrizzle,
  Snow: CloudSnow,
  Thunderstorm: CloudLightning,
  Mist: CloudFog,
  Fog: CloudFog,
  Haze: CloudFog,
  Smoke: CloudFog,
};

export default function WeatherIcon({
  condition,
  night = false,
  size = 60,
}) {
  const Icon =
    condition === "Clear" && night
      ? Moon
      : icons[condition] || Cloud;

  return (
    <Icon
      size={size}
      strokeWidth={1.5}
      className={
        condition === "Clear"
          ? "text-amber-300"
          : "text-sky-200"
      }
    />
  );
}
