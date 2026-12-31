import { useEffect, useState } from 'react';
import { isWetCode } from '../../utils/weather';

interface WeatherData {
  temperature: number;
  weatherCode: number;
  windspeed: number;
  precipitation: number;
  humidity: number;
  isDay: boolean;
}

interface Props {
  lat: number;
  lng: number;
}

// Open-Meteo WMO weather code to label
const codeToLabel = (code: number): { label: string } => {
  if (code === 0) return { label: '晴朗' };
  if ([1, 2].includes(code)) return { label: '大致晴朗' };
  if (code === 3) return { label: '多雲' };
  if ([45, 48].includes(code)) return { label: '起霧' };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: '毛毛雨' };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: '降雨' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: '降雪' };
  if ([95, 96, 99].includes(code)) return { label: '雷暴' };
  return { label: '未知' };
};

const WeatherWidget = ({ lat, lng }: Props) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation,is_day&timezone=Asia/Taipei`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('天氣資料無法載入');
        const data = await res.json();
        const c = data.current;
        setWeather({
          temperature: Math.round(c.temperature_2m),
          weatherCode: c.weather_code,
          windspeed: Math.round(c.wind_speed_10m),
          precipitation: c.precipitation,
          humidity: c.relative_humidity_2m,
          isDay: c.is_day === 1,
        });
      } catch (e) {
        setError('天氣資料暫時無法取得');
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [lat, lng]);

  const box = 'min-h-[176px] bg-kitchen p-6';
  if (loading) return <div className={box} aria-busy="true" />;
  if (error || !weather)
    return (
      <div className="bg-kitchen-light p-6">
        <p className="text-[17px]">現在讀不到天氣，出門前看一下窗外。</p>
      </div>
    );

  const { label } = codeToLabel(weather.weatherCode);
  const wet = weather.precipitation > 0 || isWetCode(weather.weatherCode);
  const windy = weather.windspeed >= 30;

  return (
    <div className={box}>
      <h2 className="font-round text-[28px] leading-tight">{wet ? '現在在下雨，先別去' : windy ? '風很大，球會亂飄' : '現在可以打'}</h2>
      <p className="mt-3 flex items-baseline gap-3">
        <span className="font-round text-[64px] leading-none tabular-nums">{weather.temperature}°</span>
        <span className="text-xl font-bold">{label}</span>
      </p>
      <p className="mt-3">
        風速每小時 {weather.windspeed} 公里，濕度 {weather.humidity}%。資料來自 Open-Meteo。
      </p>
    </div>
  );
};

export default WeatherWidget;
