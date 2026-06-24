import React from 'react';
import { motion } from 'framer-motion';
import { useWeatherStore } from '../store/weatherStore';
import { getWindDirection } from '@/shared/utils/weatherUtils';

interface DCardProps {
  icon: React.ReactNode; label: string; value: string;
  sub?: string; accentColor?: string; progress?: number; delay?: number;
}

const DCard: React.FC<DCardProps> = ({ icon, label, value, sub, accentColor, progress, delay=0 }) => (
  <motion.div className="detail-card"
    initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
    transition={{ delay:0.3+delay, duration:0.4, ease:[0.16,1,0.3,1] }}
    whileHover={{ y:-2, transition:{ duration:0.15 } }}
    style={accentColor ? { background:`linear-gradient(140deg,${accentColor}16 0%,rgba(255,255,255,0.04) 100%)` } : undefined}>
    <div className="detail-icon" style={{ color:accentColor??'rgba(255,255,255,0.42)' }}>{icon}</div>
    <div className="detail-label">{label}</div>
    <div className="detail-value">{value}</div>
    {sub&&<div className="detail-sub">{sub}</div>}
    {progress!==undefined&&(
      <div className="detail-bar-bg">
        <motion.div className="detail-bar-fill"
          style={{ background:accentColor??'rgba(255,255,255,0.5)' }}
          initial={{ width:0 }}
          animate={{ width:`${Math.min(progress*100,100)}%` }}
          transition={{ delay:0.5+delay, duration:0.7, ease:[0.16,1,0.3,1] }}/>
      </div>
    )}
  </motion.div>
);

export const WeatherDetails: React.FC = () => {
  const { weatherData } = useWeatherStore();
  if (!weatherData) return null;
  const windDir = getWindDirection(weatherData.windDeg);
  const sr = new Date(weatherData.sunrise*1000).toLocaleTimeString('az-AZ',{hour:'2-digit',minute:'2-digit'});
  const ss = new Date(weatherData.sunset*1000).toLocaleTimeString('az-AZ',{hour:'2-digit',minute:'2-digit'});
  const now = Math.floor(Date.now()/1000);
  const sunP = Math.max(0,Math.min(1,(now-weatherData.sunrise)/(weatherData.sunset-weatherData.sunrise)));
  const ip = { viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:"1.8", width:18, height:18 };

  const cards: DCardProps[] = [
    { icon:<svg {...ip}><path d="M12 2C6 8 4 12 4 15a8 8 0 0 0 16 0c0-3-2-7-8-13z"/></svg>,
      label:'Rütubət', value:`${weatherData.humidity}%`,
      sub:weatherData.humidity>70?'Yüksək':weatherData.humidity>40?'Normal':'Aşağı',
      accentColor:'#4fc3f7', progress:weatherData.humidity/100 },
    { icon:<svg {...ip}><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>,
      label:'Külək', value:`${weatherData.windSpeed}m/s`, sub:windDir,
      accentColor:'#81d4fa', progress:Math.min(weatherData.windSpeed/20,1) },
    { icon:<svg {...ip}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
      label:'Görünüş', value:`${weatherData.visibility}km`,
      sub:weatherData.visibility>=10?'Aydın':weatherData.visibility>=5?'Orta':'Zəif',
      accentColor:'#a5d6a7', progress:Math.min(weatherData.visibility/10,1) },
    { icon:<svg {...ip}><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>,
      label:'Təzyiq', value:`${weatherData.pressure}`, sub:'hPa',
      accentColor:'#ce93d8', progress:(weatherData.pressure-960)/(1060-960) },
    { icon:<svg {...ip}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg>,
      label:'Günəş çıxır', value:sr, sub:'Sübh',
      accentColor:'#ffe082', progress:sunP },
    { icon:<svg {...ip}><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
      label:'Günəş batar', value:ss, sub:'Axşam',
      accentColor:'#ffab76', progress:sunP },
    { icon:<svg {...ip}><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>,
      label:'Buludluluq', value:`${weatherData.clouds}%`,
      sub:weatherData.clouds>75?'Tutqun':weatherData.clouds>25?'Az bulud':'Açıq',
      accentColor:'#b0bec5', progress:weatherData.clouds/100 },
    { icon:<svg {...ip}><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>,
      label:'Hiss edilən', value:`${weatherData.feelsLike}°`, sub:'Temperatur',
      accentColor:'#ef9a9a' },
  ];

  return (
    <motion.div className="details-section"
      initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2 }}>
      <motion.h3 className="details-title"
        initial={{ opacity:0, x:-6 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.22 }}>
        Hava Detalları
      </motion.h3>
      <div className="details-grid">
        {cards.map((c,i)=><DCard key={i} {...c} delay={i*0.03}/>)}
      </div>
    </motion.div>
  );
};
