import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useWeatherStore } from '@/features/weather/store/weatherStore';
import { SearchBar } from '@/features/search/components/SearchBar';
import { WeatherCard } from '@/features/weather/components/WeatherCard';
import { WeatherDetails } from '@/features/weather/components/WeatherDetails';
import { WeatherBackground } from '@/features/weather/components/WeatherBackground';
import { HourlyForecast } from '@/features/weather/components/HourlyForecast';
import { LoadingSkeleton } from '@/shared/components/LoadingSkeleton';
import { getWeatherGradient, getTimeOfDay } from '@/shared/utils/weatherUtils';
import './App.css';

/* ---------- City chip ---------- */
const CityChip: React.FC<{ city: string }> = ({ city }) => {
  const { fetchWeather } = useWeatherStore();
  return (
    <motion.button className="city-chip"
      onClick={() => fetchWeather(city)}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}>
      {city}
    </motion.button>
  );
};

/* ---------- Empty state ---------- */
const EmptyState: React.FC = () => (
  <motion.div className="empty-state"
    initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.6 }}>
    <motion.div className="empty-icon"
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
      <svg viewBox="0 0 160 160" width="140" height="140">
        <defs>
          <radialGradient id="eg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(100,180,255,0.25)"/>
            <stop offset="100%" stopColor="transparent"/>
          </radialGradient>
        </defs>
        <circle cx="80" cy="80" r="75" fill="url(#eg)"/>
        {[0,45,90,135,180,225,270,315].map((a,i)=>(
          <motion.line key={i}
            x1={80+35*Math.cos(a*Math.PI/180)} y1={80+35*Math.sin(a*Math.PI/180)}
            x2={80+56*Math.cos(a*Math.PI/180)} y2={80+56*Math.sin(a*Math.PI/180)}
            stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeLinecap="round"
            animate={{ opacity:[0.4,1,0.4] }}
            transition={{ duration:2, repeat:Infinity, delay:i*0.25 }}/>
        ))}
        <circle cx="80" cy="80" r="22" fill="rgba(255,215,50,0.75)"/>
        <ellipse cx="73" cy="70" rx="9" ry="6" fill="rgba(255,255,255,0.5)" style={{filter:'blur(3px)'}}/>
      </svg>
    </motion.div>
    <h2 className="empty-title">Hava Durumu</h2>
    <p className="empty-subtitle">Şəhər adı daxil edin<br/>və ya GPS-dən istifadə edin</p>
    <div className="popular-cities">
      <p className="popular-label">Populyar şəhərlər</p>
      <div className="city-chips">
        {['Bakı','İstanbul','London','Dubai','Paris','Tokyo'].map(c=>(
          <CityChip key={c} city={c}/>
        ))}
      </div>
    </div>
  </motion.div>
);

/* ---------- Crossfade background ---------- */
interface BgLayer { id: number; gradient: string }

const BackgroundCrossfade: React.FC<{ gradient: string }> = ({ gradient }) => {
  const [layers, setLayers] = useState<BgLayer[]>([
    { id: 0, gradient }
  ]);
  const counterRef = useRef(1);

  useEffect(() => {
    setLayers(prev => {
      // Add new layer on top; keep only last 2
      const next = [...prev, { id: counterRef.current++, gradient }];
      return next.slice(-2);
    });
  }, [gradient]);

  return (
    <div className="bg-crossfade">
      {layers.map((layer, i) => (
        <motion.div
          key={layer.id}
          className="bg-layer"
          style={{ background: layer.gradient }}
          initial={{ opacity: i === 0 ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

/* ---------- App ---------- */
const App: React.FC = () => {
  const { weatherData, isLoading, error, clearError, fetchWeather } = useWeatherStore();

  const isDay = weatherData
    ? getTimeOfDay(weatherData.timestamp, weatherData.timezone)
    : true;

  // Stable gradient — never reset to default while loading
  const stableGradientRef = useRef(
    'radial-gradient(ellipse at 20% 10%, #1a1f3c 0%, #0d1120 40%, #060810 100%)'
  );
  const [currentGradient, setCurrentGradient] = useState(stableGradientRef.current);

  useEffect(() => {
    if (weatherData) {
      const g = getWeatherGradient(weatherData.condition, isDay);
      stableGradientRef.current = g;
      setCurrentGradient(g);
    }
    // Do NOT update gradient while loading — keep the previous one
  }, [weatherData]); // eslint-disable-line

  useEffect(() => { fetchWeather('Baku'); }, []); // eslint-disable-line

  return (
    <div className="app">
      {/* Smooth crossfading background — never goes black */}
      <BackgroundCrossfade gradient={currentGradient} />

      <WeatherBackground
        condition={weatherData?.condition ?? 'Clear'}
        isDay={isDay}
      />

      <div className="app-container">
        <SearchBar />

        <AnimatePresence>
          {error && (
            <motion.div className="error-toast"
              initial={{ opacity:0, y:-8, scale:0.95 }}
              animate={{ opacity:1, y:0, scale:1 }}
              exit={{ opacity:0, scale:0.95 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 8v4M12 16h.01"/>
              </svg>
              {error}
              <button className="error-close" onClick={clearError}>✕</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content — skeleton floats over existing data, no black flash */}
        <div className="content-wrapper">
          {weatherData && (
            <motion.div
              key={weatherData.city}
              className="weather-content"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <WeatherCard />
              <HourlyForecast />
              <WeatherDetails />
            </motion.div>
          )}

          {!weatherData && !isLoading && <EmptyState />}

          <AnimatePresence>
            {isLoading && (
              <motion.div
                className="loading-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <LoadingSkeleton />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default App;
