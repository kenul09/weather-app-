import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWeatherStore } from "../store/weatherStore";
import { WeatherIcon } from "./WeatherIcon";
import {
  getTimeOfDay,
  formatDate,
} from "@/shared/utils/weatherUtils";
import { useLiveClock } from "@/shared/hooks/useLiveClock";

export const WeatherCard: React.FC = () => {
  const { weatherData, unit, setUnit } = useWeatherStore();

  if (!weatherData) return null;

  const isDay = getTimeOfDay(
    weatherData.timestamp,
    weatherData.timezone
  );

  const dateStr = formatDate(
    weatherData.timestamp,
    weatherData.timezone
  );

  const unitSymbol = unit === "metric" ? "°C" : "°F";

  const { h, m, s } = useLiveClock(weatherData.timezone);

  return (
    <motion.div
      className="weather-card"
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="weather-header">
        <motion.div
          className="city-name"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            width="12"
            height="12"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>

          {weatherData.city}, {weatherData.country}
        </motion.div>

        <motion.button
          className="unit-toggle"
          onClick={() =>
            setUnit(
              unit === "metric"
                ? "imperial"
                : "metric"
            )
          }
          whileTap={{ scale: 0.92 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          {unit === "metric"
            ? "°C / °F"
            : "°F / °C"}
        </motion.button>
      </div>

      <motion.div
        className="live-clock"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={h}
            className="clock-h"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {h}
          </motion.span>
        </AnimatePresence>

        <motion.span
          className="clock-sep"
          animate={{
            opacity: [1, 0.2, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          :
        </motion.span>

        <AnimatePresence mode="wait">
          <motion.span
            key={m}
            className="clock-m"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {m}
          </motion.span>
        </AnimatePresence>

        <span className="clock-s">{s}</span>

        <span className="clock-date">
          {dateStr}
        </span>
      </motion.div>

      <div className="weather-main">
        <motion.div
          className="weather-icon-wrapper"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <WeatherIcon
            condition={weatherData.condition}
            size={110}
            isDay={isDay}
          />
        </motion.div>

        <motion.div
          className="temperature-display"
          initial={{
            opacity: 0,
            scale: 0.88,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.2,
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <span className="temp-value">
            {weatherData.temperature}
          </span>

          <span className="temp-unit">
            {unitSymbol}
          </span>
        </motion.div>

        <motion.div
          className="condition-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.28 }}
        >
          {weatherData.description
            .charAt(0)
            .toUpperCase() +
            weatherData.description.slice(1)}
        </motion.div>

        <motion.div
          className="temp-range"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.34 }}
        >
          <span>
            ↑ {weatherData.tempMax}
            {unitSymbol}
          </span>

          <span className="separator">
            ·
          </span>

          <span>
            ↓ {weatherData.tempMin}
            {unitSymbol}
          </span>

          <span className="separator">
            ·
          </span>

          <span>
            Hiss:
            {" "}
            {weatherData.feelsLike}
            {unitSymbol}
          </span>
        </motion.div>

        <motion.div
          className="summary-pills"
          initial={{
            opacity: 0,
            y: 6,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.42,
          }}
        >
          <span className="pill">
            🌬 {weatherData.windSpeed} m/s
          </span>

          <span className="pill">
            💧 {weatherData.humidity}%
          </span>

          <span className="pill">
            👁 {weatherData.visibility} km
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};