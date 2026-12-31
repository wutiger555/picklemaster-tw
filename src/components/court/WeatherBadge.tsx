import type { CourtWeather } from '../../hooks/useCourtsWeather';

interface Props {
  lat: number;
  lng: number;
  weather: CourtWeather | undefined;
}

const sky = (w: CourtWeather) => {
  if (w.isRaining) return '下雨中';
  if (w.nextRainHours !== null && w.nextRainHours <= 3) return `${w.nextRainHours} 小時後會下雨`;
  return w.weatherCode >= 2 ? '多雲' : '晴';
};

export default function WeatherBadge({ weather }: Props) {
  if (!weather) return null;
  const wet = weather.isRaining || (weather.nextRainHours !== null && weather.nextRainHours <= 3);
  return (
    <span className={`text-[15px] ${wet ? 'font-bold text-deck' : ''}`} title={`未來 6 小時最高降雨機率 ${weather.rainChanceNext6h}%`}>
      {Math.round(weather.temp)}°C {sky(weather)}
    </span>
  );
}
