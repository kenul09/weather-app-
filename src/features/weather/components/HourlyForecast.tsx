import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { useWeatherStore } from "../store/weatherStore";
import { WeatherIcon } from "./WeatherIcon";

import { WeatherCondition } from "@/shared/types";
import { getTimeOfDay } from "@/shared/utils/weatherUtils";

interface HourSlot {
  hour: string;
  temp: number;
  condition: WeatherCondition;
  isDay: boolean;
  pop: number;
}

interface ForecastResponse {
  list: Array<{
    dt: number;
    main: {
      temp: number;
    };
    weather: Array<{
      main: string;
    }>;
    pop: number;
  }>;
}

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export const HourlyForecast: React.FC = () => {
  const { weatherData, unit } = useWeatherStore();

  const [slots, setSlots] = useState<HourSlot[]>([]);

  useEffect(() => {
    if (!weatherData) {
      setSlots([]);
      return;
    }

    const controller = new AbortController();

    const fetchForecast = async () => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
            `${weatherData.city},${weatherData.country}`
          )}&appid=${API_KEY}&units=${unit}&cnt=8`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Forecast request failed");
        }

        const data: ForecastResponse = await response.json();

        const forecast: HourSlot[] = data.list.map((item) => {
          const localTs = item.dt + weatherData.timezone;
          const date = new Date(localTs * 1000);

          const hour = date.getUTCHours();

          return {
            hour:
              hour === 0
                ? "12AM"
                : hour < 12
                ? `${hour}AM`
                : hour === 12
                ? "12PM"
                : `${hour - 12}PM`,
            temp: Math.round(item.main.temp),
            condition:
              (item.weather[0]?.main as WeatherCondition) ?? "Clear",
            isDay: getTimeOfDay(item.dt, weatherData.timezone),
            pop: item.pop ?? 0,
          };
        });

        if (!controller.signal.aborted) {
          setSlots(forecast);
        }
      } catch (err) {
        if (
          err instanceof DOMException &&
          err.name === "AbortError"
        ) {
          return;
        }

        console.error(err);

        if (!controller.signal.aborted) {
          setSlots([]);
        }
      }
    };

    fetchForecast();

    return () => controller.abort();
  }, [weatherData, unit]);

  if (!weatherData || slots.length === 0) return null;

  return (
    <motion.div
      className="hourly-section"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="details-title">Saatlıq Proqnoz</h3>

      <div className="hourly-strip">
        {slots.map((slot, index) => (
          <motion.div
            key={`${slot.hour}-${index}`}
            className={`hour-card ${
              index === 0 ? "hour-card--now" : ""
            }`}
          >
            <span className="hour-label">
              {index === 0 ? "İndi" : slot.hour}
            </span>

            {slot.pop > 0.2 && (
              <span className="hour-pop">
                {Math.round(slot.pop * 100)}%
              </span>
            )}

            <div className="hour-icon">
              <WeatherIcon
                condition={slot.condition}
                size={36}
                isDay={slot.isDay}
              />
            </div>

            <span className="hour-temp">
              {slot.temp}°
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};