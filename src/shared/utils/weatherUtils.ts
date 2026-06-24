import { WeatherCondition } from '../types';

export const getWeatherGradient = (condition: WeatherCondition, isDay: boolean): string => {
  if (!isDay) {
    switch (condition) {
      case 'Clear':
        return 'radial-gradient(ellipse at 20% 10%, #1a1f3c 0%, #0d1120 40%, #060810 100%)';
      case 'Clouds':
        return 'linear-gradient(175deg, #1c2030 0%, #111520 60%, #080a12 100%)';
      case 'Rain': case 'Drizzle':
        return 'linear-gradient(175deg, #0e1520 0%, #0a1018 60%, #050810 100%)';
      case 'Thunderstorm':
        return 'linear-gradient(175deg, #0a0c18 0%, #060810 60%, #020308 100%)';
      default:
        return 'radial-gradient(ellipse at 20% 10%, #1a1f3c 0%, #0d1120 40%, #060810 100%)';
    }
  }

  const gradients: Record<WeatherCondition, string> = {
    Clear:
      'radial-gradient(ellipse at 50% 0%, #1e7fe8 0%, #1565c0 30%, #0d47a1 70%, #082a72 100%)',
    Clouds:
      'linear-gradient(175deg, #3d4f6e 0%, #2c3a52 40%, #1a2235 100%)',
    Rain:
      'linear-gradient(175deg, #1a2d4a 0%, #112238 50%, #091525 100%)',
    Drizzle:
      'linear-gradient(175deg, #1e334f 0%, #142540 50%, #0c1828 100%)',
    Thunderstorm:
      'linear-gradient(175deg, #111720 0%, #0d1018 50%, #070a10 100%)',
    Snow:
      'linear-gradient(175deg, #8fa8c8 0%, #7090b5 40%, #546f90 100%)',
    Mist:
      'linear-gradient(175deg, #3d4a58 0%, #2e3840 60%, #1f2830 100%)',
    Fog:
      'linear-gradient(175deg, #3d4a58 0%, #2e3840 60%, #1f2830 100%)',
    Haze:
      'linear-gradient(175deg, #5c4e3a 0%, #453a2a 50%, #2e251a 100%)',
    Smoke:
      'linear-gradient(175deg, #353535 0%, #272727 50%, #1a1a1a 100%)',
    Dust:
      'linear-gradient(175deg, #6b5020 0%, #523c18 50%, #3a2a10 100%)',
    Sand:
      'linear-gradient(175deg, #6b5020 0%, #523c18 50%, #3a2a10 100%)',
    Ash:
      'linear-gradient(175deg, #3a3a3a 0%, #2a2a2a 50%, #1c1c1c 100%)',
    Squall:
      'linear-gradient(175deg, #1e2c3c 0%, #161f2c 50%, #0e141c 100%)',
    Tornado:
      'linear-gradient(175deg, #151a22 0%, #0e1018 50%, #08090e 100%)',
  };

  return gradients[condition] ?? gradients.Clear;
};

export const getBokehColors = (condition: WeatherCondition, isDay: boolean): string[] => {
  if (!isDay) return ['#2a3a8a', '#1a2a6a', '#3a2a8a'];
  switch (condition) {
    case 'Clear': return ['#1e90ff', '#0060cc', '#00aaff'];
    case 'Clouds': return ['#4a6080', '#3a5070', '#506080'];
    case 'Rain': case 'Drizzle': return ['#1a4a7a', '#0a3060', '#2a5a8a'];
    case 'Thunderstorm': return ['#1a1a3a', '#0a0a2a', '#2a1a4a'];
    case 'Snow': return ['#8aaac8', '#7090b0', '#90aac0'];
    default: return ['#1e90ff', '#0060cc', '#00aaff'];
  }
};

export const getTimeOfDay = (timestamp: number, timezone: number): boolean => {
  const localTime = new Date((timestamp + timezone) * 1000);
  const hours = localTime.getUTCHours();
  return hours >= 6 && hours < 20;
};

export const formatTime = (timestamp: number, timezone: number): string => {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toUTCString().slice(17, 22);
};

export const formatDate = (timestamp: number, timezone: number): string => {
  const date = new Date((timestamp + timezone) * 1000);
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  };
  return date.toLocaleDateString('az-AZ', options);
};

export const getWindDirection = (deg: number): string => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};
