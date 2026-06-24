import axios, { AxiosInstance } from "axios";
import { WeatherApiResponse } from "../types";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

if (!API_KEY) {
  throw new Error("VITE_OPENWEATHER_API_KEY is missing");
}

const WEATHER_URL = "https://api.openweathermap.org/data/2.5";

const weatherClient: AxiosInstance = axios.create({
  baseURL: WEATHER_URL,
});

export const weatherApi = {
  async getByCity(
    city: string,
    units: "metric" | "imperial" = "metric"
  ): Promise<WeatherApiResponse> {
    try {
      const input = city.trim();

      if (!input) {
        throw new Error("City is empty");
      }

      const { data } =
        await weatherClient.get<WeatherApiResponse>(
          "/weather",
          {
            params: {
              q: input,
              units,
              appid: API_KEY,
            },
          }
        );

      return data;
    } catch (error) {
      console.error("Weather API Error:", error);
      throw error;
    }
  },

  async getByCoords(
    lat: number,
    lon: number,
    units: "metric" | "imperial" = "metric"
  ): Promise<WeatherApiResponse> {
    try {
      const { data } =
        await weatherClient.get<WeatherApiResponse>(
          "/weather",
          {
            params: {
              lat,
              lon,
              units,
              appid: API_KEY,
            },
          }
        );

      return data;
    } catch (error) {
      console.error("Weather API Error:", error);
      throw error;
    }
  },
};