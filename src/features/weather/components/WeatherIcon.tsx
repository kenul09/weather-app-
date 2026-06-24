import React from 'react';
import { motion } from 'framer-motion';
import { WeatherCondition } from '@/shared/types';

interface WeatherIconProps {
  condition: WeatherCondition;
  size?: number;
  isDay?: boolean;
}

/* ========== SUN ========== */
const SunIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 160 160">
    <defs>
      <radialGradient id="sunCore" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#fff7b0" />
        <stop offset="45%" stopColor="#FFD700" />
        <stop offset="100%" stopColor="#FF8C00" />
      </radialGradient>
      <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="rgba(255,210,0,0.4)" />
        <stop offset="100%" stopColor="rgba(255,210,0,0)" />
      </radialGradient>
    </defs>
    <motion.circle cx="80" cy="80" r="68" fill="url(#sunGlow)"
      animate={{ scale:[1,1.12,1], opacity:[0.7,1,0.7] }}
      transition={{ duration:3, repeat:Infinity, ease:'easeInOut' }} />
    {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle,i)=>(
      <motion.line key={i}
        x1={80+37*Math.cos(angle*Math.PI/180)} y1={80+37*Math.sin(angle*Math.PI/180)}
        x2={80+57*Math.cos(angle*Math.PI/180)} y2={80+57*Math.sin(angle*Math.PI/180)}
        stroke="#FFD060" strokeWidth={i%2===0?3.5:2} strokeLinecap="round"
        animate={{ opacity:[0.5,1,0.5] }}
        transition={{ duration:2, repeat:Infinity, delay:i*0.16 }} />
    ))}
    <motion.circle cx="80" cy="80" r="30" fill="url(#sunCore)"
      animate={{ scale:[1,1.04,1] }}
      transition={{ duration:2.5, repeat:Infinity }}
      style={{ filter:'drop-shadow(0 0 14px rgba(255,200,0,0.85))' }} />
    <ellipse cx="71" cy="68" rx="11" ry="7" fill="rgba(255,255,255,0.45)" style={{ filter:'blur(3px)' }} />
  </svg>
);

/* ========== MOON ========== */
const MoonIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 160 160">
    <defs>
      <radialGradient id="moonGrad" cx="38%" cy="33%" r="68%">
        <stop offset="0%" stopColor="#f8f8ff" />
        <stop offset="55%" stopColor="#ccd4e8" />
        <stop offset="100%" stopColor="#8898b8" />
      </radialGradient>
    </defs>
    <motion.circle cx="80" cy="80" r="65" fill="rgba(160,185,255,0.07)"
      animate={{ scale:[1,1.1,1] }} transition={{ duration:4, repeat:Infinity }} />
    <motion.path d="M 95 38 A 44 44 0 1 0 95 122 A 32 32 0 1 1 95 38 Z"
      fill="url(#moonGrad)"
      animate={{ opacity:[0.88,1,0.88] }}
      transition={{ duration:4, repeat:Infinity }}
      style={{ filter:'drop-shadow(0 0 18px rgba(180,200,255,0.55))' }} />
    <circle cx="89" cy="58" r="5.5" fill="rgba(130,150,185,0.35)" />
    <circle cx="103" cy="82" r="3.5" fill="rgba(130,150,185,0.28)" />
    <circle cx="84" cy="97" r="4.5" fill="rgba(130,150,185,0.32)" />
    <ellipse cx="77" cy="54" rx="13" ry="8" fill="rgba(255,255,255,0.32)" style={{ filter:'blur(4px)' }} />
    {[{cx:122,cy:42,r:3},{cx:132,cy:70,r:2.5},{cx:110,cy:26,r:2},{cx:36,cy:48,r:2}].map((s,i)=>(
      <motion.circle key={i} {...s} fill="white"
        animate={{ opacity:[0.1,0.9,0.1] }}
        transition={{ duration:2+i*0.6, repeat:Infinity, delay:i*0.8 }} />
    ))}
  </svg>
);

/* ========== REALISTIC 3D CLOUD ========== */
const RealisticCloud: React.FC<{
  dark?: boolean;
  scale?: number;
  x?: number;
  y?: number;
  opacity?: number;
}> = ({ dark = false, scale = 1, x = 0, y = 0, opacity = 1 }) => {
  const baseLight = dark ? '#5a6880' : '#d8e8f8';
  const baseMid   = dark ? '#3e4e62' : '#b8cfe8';
  const baseDark  = dark ? '#2a3545' : '#8aaac8';
  const specular  = dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.85)';
  const shadow    = dark ? 'rgba(0,0,0,0.5)' : 'rgba(60,90,140,0.35)';
  const id = dark ? 'cloudDark' : 'cloudLight';

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        {/* Main volumetric gradient - top-lit */}
        <radialGradient id={`${id}Top`} cx="42%" cy="25%" r="65%">
          <stop offset="0%"   stopColor={baseLight} />
          <stop offset="55%"  stopColor={baseMid} />
          <stop offset="100%" stopColor={baseDark} />
        </radialGradient>
        {/* Side gradient for depth */}
        <radialGradient id={`${id}Right`} cx="80%" cy="55%" r="50%">
          <stop offset="0%"   stopColor={baseDark} stopOpacity="0.6" />
          <stop offset="100%" stopColor={baseDark} stopOpacity="0" />
        </radialGradient>
        {/* Bottom shadow gradient */}
        <linearGradient id={`${id}Bot`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor={shadow} stopOpacity="0.5" />
        </linearGradient>
        {/* Soft drop shadow blur */}
        <filter id={`${id}Blur`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${id}Soft`} x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>

      {/* === Drop shadow === */}
      <ellipse cx="70" cy="95" rx="62" ry="10"
        fill={shadow} style={{ filter:`url(#${id}Blur)`, opacity:0.5 }} />

      {/* === Main cloud body - back puffs first === */}
      {/* Back right puff */}
      <ellipse cx="95" cy="60" rx="32" ry="26"
        fill={`url(#${id}Top)`}
        style={{ filter:`url(#${id}Soft)` }} />
      {/* Back left puff */}
      <ellipse cx="30" cy="65" rx="26" ry="22"
        fill={`url(#${id}Top)`}
        style={{ filter:`url(#${id}Soft)` }} />
      {/* Center top - tallest puff */}
      <ellipse cx="62" cy="48" rx="38" ry="34"
        fill={`url(#${id}Top)`} />
      {/* Front bottom body fills gap */}
      <rect x="8" y="66" width="120" height="28" rx="14"
        fill={`url(#${id}Top)`} />

      {/* === Darkening overlay for depth === */}
      <ellipse cx="95" cy="65" rx="32" ry="25"
        fill={`url(#${id}Right)`} />
      {/* Bottom shadow overlay */}
      <rect x="8" y="70" width="120" height="28" rx="14"
        fill={`url(#${id}Bot)`} />

      {/* === Specular highlights (top light) === */}
      {/* Main highlight blob */}
      <ellipse cx="52" cy="36" rx="22" ry="14"
        fill={specular}
        style={{ filter:`url(#${id}Soft)`, opacity: dark ? 0.5 : 0.7 }} />
      {/* Secondary smaller highlight */}
      <ellipse cx="88" cy="46" rx="14" ry="9"
        fill={specular}
        style={{ filter:`url(#${id}Soft)`, opacity: dark ? 0.3 : 0.5 }} />
      {/* Left puff highlight */}
      <ellipse cx="25" cy="55" rx="10" ry="7"
        fill={specular}
        style={{ filter:`url(#${id}Soft)`, opacity: dark ? 0.25 : 0.45 }} />
    </g>
  );
};

/* ========== RAIN DROPS ========== */
const Drops: React.FC<{ count?: number; heavy?: boolean }> = ({ count = 7, heavy = false }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <motion.line key={i}
        x1={14 + i * (heavy ? 16 : 18)} y1="94"
        x2={10 + i * (heavy ? 16 : 18)} y2={heavy ? 116 : 112}
        stroke={heavy ? 'rgba(120,180,240,0.85)' : 'rgba(150,200,255,0.7)'}
        strokeWidth={heavy ? 2.5 : 1.8}
        strokeLinecap="round"
        animate={{ y:[0,24], opacity:[0.9,0] }}
        transition={{
          duration: heavy ? 0.5 : 0.7,
          repeat:Infinity,
          delay:(i*0.13) % 0.65,
          ease:'easeIn',
        }} />
    ))}
  </>
);

/* ========== SNOWFLAKES ========== */
const Flakes: React.FC = () => (
  <>
    {[22,46,70,94,118].map((x,i)=>(
      <motion.text key={i} x={x} y="106" fontSize={13+(i%2)*4}
        fill="rgba(220,240,255,0.92)" textAnchor="middle"
        style={{ filter:'drop-shadow(0 0 5px rgba(200,230,255,0.8))' }}
        animate={{ y:[0,28], opacity:[1,0], rotate:[0,i%2===0?180:-180] }}
        transition={{ duration:1.4+i*0.2, repeat:Infinity, delay:i*0.38, ease:'easeIn' }}>
        ❄
      </motion.text>
    ))}
  </>
);

/* ========== ICON ROUTER ========== */
export const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, size = 130, isDay = true }) => {
  const vb = "0 0 140 140";

  switch (condition) {
    case 'Clear':
      return isDay ? <SunIcon size={size} /> : <MoonIcon size={size} />;

    case 'Clouds':
      return (
        <svg width={size} height={size} viewBox={vb}>
          {/* Back cloud — lighter, smaller, offset */}
          <motion.g
            animate={{ x:[-5,5,-5] }}
            transition={{ duration:6, repeat:Infinity, ease:'easeInOut' }}>
            <RealisticCloud x={14} y={8} scale={0.72} opacity={0.65} />
          </motion.g>
          {/* Front cloud */}
          <motion.g
            animate={{ x:[4,-4,4] }}
            transition={{ duration:4.5, repeat:Infinity, ease:'easeInOut' }}>
            <RealisticCloud x={4} y={28} scale={0.95} />
          </motion.g>
        </svg>
      );

    case 'Rain':
      return (
        <svg width={size} height={size} viewBox={vb}>
          <motion.g animate={{ x:[-3,3,-3] }} transition={{ duration:3.5, repeat:Infinity }}>
            <RealisticCloud x={4} y={6} scale={0.92} dark />
          </motion.g>
          <Drops count={7} heavy />
        </svg>
      );

    case 'Drizzle':
      return (
        <svg width={size} height={size} viewBox={vb}>
          <motion.g animate={{ x:[-2,2,-2] }} transition={{ duration:4, repeat:Infinity }}>
            <RealisticCloud x={6} y={8} scale={0.88} />
          </motion.g>
          <Drops count={5} />
        </svg>
      );

    case 'Thunderstorm':
      return (
        <svg width={size} height={size} viewBox={vb}>
          <motion.g animate={{ x:[-2,2,-2] }} transition={{ duration:2.5, repeat:Infinity }}>
            <RealisticCloud x={2} y={4} scale={0.92} dark />
          </motion.g>
          <Drops count={6} heavy />
          <motion.path
            d="M 73 62 L 59 84 L 69 84 L 55 108 L 82 78 L 70 78 Z"
            fill="#FFE44D"
            style={{ filter:'drop-shadow(0 0 10px rgba(255,220,0,0.95))' }}
            animate={{ opacity:[0,0,1,0.8,0,1,0] }}
            transition={{ duration:2.8, repeat:Infinity, times:[0,0.3,0.35,0.45,0.5,0.52,1] }} />
        </svg>
      );

    case 'Snow':
      return (
        <svg width={size} height={size} viewBox={vb}>
          <motion.g animate={{ x:[-3,3,-3] }} transition={{ duration:4.5, repeat:Infinity }}>
            <RealisticCloud x={4} y={6} scale={0.9} opacity={0.9} />
          </motion.g>
          <Flakes />
        </svg>
      );

    case 'Mist': case 'Fog': case 'Haze':
      return (
        <svg width={size} height={size} viewBox={vb}>
          {[38,56,73,90,107].map((y,i)=>(
            <motion.rect key={i}
              x={i%2===0?8:20} y={y}
              width={i%2===0?118:98} height="8" rx="4"
              fill="rgba(255,255,255,0.45)"
              animate={{ x:[0,i%2===0?6:-6,0], opacity:[0.3,0.75,0.3] }}
              transition={{ duration:3.5, repeat:Infinity, delay:i*0.6 }} />
          ))}
        </svg>
      );

    default:
      return isDay ? <SunIcon size={size} /> : <MoonIcon size={size} />;
  }
};
