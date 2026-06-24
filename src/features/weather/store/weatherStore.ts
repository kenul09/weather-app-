import { create } from 'zustand';
import { WeatherStore, WeatherData, WeatherApiResponse } from '../types';
import { weatherApi } from '../api/weatherApi';
import { WeatherCondition } from '@/shared/types';

const mapApiToWeatherData = (
  data: WeatherApiResponse
): WeatherData => ({
  city: data.name,
  country: data.sys.country,

  temperature: Math.round(data.main.temp),
  feelsLike: Math.round(data.main.feels_like),
  tempMin: Math.round(data.main.temp_min),
  tempMax: Math.round(data.main.temp_max),

  condition: data.weather[0].main as WeatherCondition,
  description: data.weather[0].description,
  icon: data.weather[0].icon,

  humidity: data.main.humidity,
  pressure: data.main.pressure,

  windSpeed: data.wind.speed,
  windDeg: data.wind.deg,

  visibility: Math.round(data.visibility / 1000),
  clouds: data.clouds.all,

  sunrise: data.sys.sunrise,
  sunset: data.sys.sunset,

  timestamp: data.dt,
  timezone: data.timezone,
});

export const useWeatherStore = create<WeatherStore>((set, get) => ({
  weatherData: null,
  isLoading: false,
  error: null,
  unit: 'metric',

  fetchWeather: async (city: string) => {
    if (!city.trim()) return;

    set({
      isLoading: true,
      error: null,
    });

    try {
      const response = await weatherApi.getByCity(
        city.trim(),
        get().unit
      );

      set({
        weatherData: mapApiToWeatherData(response),
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      console.error(error);

      set({
        isLoading: false,
        error: 'Şəhər tapılmadı. Zəhmət olmasa yenidən yoxlayın.',
      });
    }
  },

  fetchWeatherByCoords: async (
    lat: number,
    lon: number
  ) => {
    set({
      isLoading: true,
      error: null,
    });

    try {
      const response = await weatherApi.getByCoords(
        lat,
        lon,
        get().unit
      );

      set({
        weatherData: mapApiToWeatherData(response),
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      console.error(error);

      set({
        isLoading: false,
        error: 'Məlumat yüklənmədi. Yenidən cəhd edin.',
      });
    }
  },

  setUnit: (unit) => {
    const current = get().weatherData;

    set({ unit });

    if (current) {
      get().fetchWeather(current.city);
    }
  },

  clearError: () =>
    set({
      error: null,
    }),
}));