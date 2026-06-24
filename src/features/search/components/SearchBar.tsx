import React, { useRef, KeyboardEvent, useState } from "react";
import { motion } from "framer-motion";

import { useSearchStore } from "../store/searchStore";
import { useWeatherStore } from "@/features/weather/store/weatherStore";
import { useGeolocation } from "@/features/geolocation/hooks/useGeolocation";

export const SearchBar: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const { query, setQuery } = useSearchStore();

  const {
    fetchWeather,
    fetchWeatherByCoords,
    isLoading,
  } = useWeatherStore();

  const {
    getCurrentPosition,
    isLoading: geoLoading,
  } = useGeolocation();

  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    const city = query.trim();

    if (!city || searching) return;

    try {
      setSearching(true);

      await fetchWeather(city);

      setQuery("");

      inputRef.current?.blur();
    } finally {
      setSearching(false);
    }
  };

  const handleKeyDown = async (
    e: KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      await handleSearch();
    }
  };

  const handleGeoLocation = async () => {
    try {
      const position = await getCurrentPosition();

      await fetchWeatherByCoords(
        position.coords.latitude,
        position.coords.longitude
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <motion.div
      className="search-container"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="search-bar">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>

        <input
          ref={inputRef}
          className="search-input"
          type="text"
          placeholder="Şəhər yazın..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading || searching}
        />

        <motion.button
          type="button"
          className="geo-button"
          onClick={handleGeoLocation}
          whileTap={{ scale: 0.95 }}
          disabled={geoLoading}
        >
          {geoLoading ? (
            <motion.div
              className="spinner"
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 1,
                ease: "linear",
              }}
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              width="18"
              height="18"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3m0 14v3M2 12h3m14 0h3" />
            </svg>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};