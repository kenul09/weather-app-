import { WeatherCondition, Coordinates } from '@/shared/types';

export interface WeatherApiResponse {
  coord: Coordinates;
  weather: Array<{
    id: number;
    main: WeatherCondition;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  clouds: {
    all: number;
  };
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  name: string;
  dt: number;
  timezone: number;
}

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  condition: WeatherCondition;
  description: string;
  humidity: number;
  windSpeed: number;
  windDeg: number;
  visibility: number;
  pressure: number;
  clouds: number;
  sunrise: number;
  sunset: number;
  timestamp: number;
  timezone: number;
  icon: string;
}

export interface WeatherStore {
  weatherData: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  unit: 'metric' | 'imperial';
  fetchWeather: (city: string) => Promise<void>;
  fetchWeatherByCoords: (lat: number, lon: number) => Promise<void>;
  setUnit: (unit: 'metric' | 'imperial') => void;
  clearError: () => void;
}
