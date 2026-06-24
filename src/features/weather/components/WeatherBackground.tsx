import React from 'react';
import { motion } from 'framer-motion';
import { WeatherCondition } from '@/shared/types';
import { getBokehColors } from '@/shared/utils/weatherUtils';

interface BackgroundProps {
  condition: WeatherCondition;
  isDay: boolean;
}

/* ---- Bokeh depth layer (always present) ---- */
const BokehLayer: React.FC<{ condition: WeatherCondition; isDay: boolean }> = ({ condition, isDay }) => {
  const colors = getBokehColors(condition, isDay);
  const orbs = [
    { w: 500, h: 500, top: '-10%', left: '-15%', color: colors[0], dur: 18, delay: 0 },
    { w: 400, h: 400, top: '30%', right: '-10%', color: colors[1], dur: 22, delay: 4 },
    { w: 350, h: 350, top: '60%', left: '20%', color: colors[2], dur: 26, delay: 8 },
    { w: 280, h: 280, top: '10%', left: '50%', color: colors[0], dur: 20, delay: 2 },
  ];
  return (
    <div className="bokeh-layer">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: orb.w, height: orb.h,
            top: orb.top, left: (orb as { left?: string }).left, right: (orb as { right?: string }).right,
            background: `radial-gradient(ellipse, ${orb.color}55 0%, transparent 70%)`,
            borderRadius: '50%',
            filter: 'blur(1px)',
          }}
          animate={{
            scale: [1, 1.15, 0.92, 1.08, 1],
            x: [0, 20, -15, 10, 0],
            y: [0, -15, 10, -8, 0],
          }}
          transition={{ duration: orb.dur, repeat: Infinity, delay: orb.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

/* ---- Rain ---- */
const RainBackground: React.FC<{ heavy?: boolean }> = ({ heavy = false }) => (
  <div className="bg-particles">
    {Array.from({ length: heavy ? 55 : 35 }).map((_, i) => (
      <motion.div
        key={i}
        className="rain-particle"
        style={{
          left: `${Math.random() * 105}%`,
          width: heavy ? '1.5px' : '1px',
          height: `${18 + Math.random() * 22}px`,
          opacity: 0.5 + Math.random() * 0.4,
        }}
        animate={{ y: ['-5vh', '110vh'] }}
        transition={{
          duration: heavy ? 0.45 + Math.random() * 0.25 : 0.65 + Math.random() * 0.35,
          repeat: Infinity,
          delay: Math.random() * 1.2,
          ease: 'linear',
        }}
      />
    ))}
  </div>
);

/* ---- Snow ---- */
const SnowBackground: React.FC = () => (
  <div className="bg-particles">
    {Array.from({ length: 38 }).map((_, i) => (
      <motion.div
        key={i}
        className="snow-particle"
        style={{
          left: `${Math.random() * 100}%`,
          fontSize: `${7 + Math.random() * 9}px`,
        }}
        animate={{
          y: ['-5vh', '110vh'],
          x: [0, Math.random() * 40 - 20],
          rotate: [0, 360],
        }}
        transition={{
          duration: 4 + Math.random() * 4,
          repeat: Infinity,
          delay: Math.random() * 5,
          ease: 'linear',
        }}
      >
        ❄
      </motion.div>
    ))}
  </div>
);

/* ---- Stars (night clear) ---- */
const StarBackground: React.FC = () => (
  <div className="bg-particles">
    {Array.from({ length: 90 }).map((_, i) => {
      const size = 1 + Math.random() * 2.5;
      return (
        <motion.div
          key={i}
          className="star-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 70}%`,
            width: size, height: size,
            boxShadow: size > 2.5 ? `0 0 ${size * 3}px rgba(255,255,255,0.9)` : undefined,
          }}
          animate={{ opacity: [0.1 + Math.random() * 0.3, 0.8 + Math.random() * 0.2, 0.1 + Math.random() * 0.3] }}
          transition={{
            duration: 2.5 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      );
    })}
    {/* Shooting star */}
    <motion.div
      style={{
        position: 'absolute', top: '15%', left: '-5%',
        width: '80px', height: '1.5px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9))',
        borderRadius: '2px',
        rotate: '20deg',
      }}
      animate={{ x: ['0vw', '120vw'], opacity: [0, 1, 0] }}
      transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 8, ease: 'easeIn' }}
    />
  </div>
);

/* ---- Thunder ---- */
const ThunderBackground: React.FC = () => (
  <>
    <RainBackground heavy />
    <motion.div
      className="lightning-flash"
      animate={{ opacity: [0, 0, 0, 0, 0.25, 0, 0.12, 0] }}
      transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 4 + Math.random() * 6 }}
    />
  </>
);

/* ---- Mist / Fog ---- */
const MistBackground: React.FC = () => (
  <div className="bg-particles">
    {[0, 1, 2, 3].map((i) => (
      <motion.div
        key={i}
        style={{
          position: 'absolute',
          top: `${15 + i * 20}%`,
          left: i % 2 === 0 ? '-30%' : '60%',
          width: '80vw', height: '120px',
          background: 'radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(20px)',
        }}
        animate={{ x: i % 2 === 0 ? ['0%', '50%', '0%'] : ['0%', '-50%', '0%'], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 12 + i * 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    ))}
  </div>
);

export const WeatherBackground: React.FC<BackgroundProps> = ({ condition, isDay }) => {
  const renderParticles = () => {
    switch (condition) {
      case 'Rain': return <RainBackground heavy />;
      case 'Drizzle': return <RainBackground />;
      case 'Snow': return <SnowBackground />;
      case 'Thunderstorm': return <ThunderBackground />;
      case 'Mist': case 'Fog': case 'Haze': return <MistBackground />;
      case 'Clear': return !isDay ? <StarBackground /> : null;
      default: return null;
    }
  };

  return (
    <div className="weather-background">
      <BokehLayer condition={condition} isDay={isDay} />
      {renderParticles()}
    </div>
  );
};
