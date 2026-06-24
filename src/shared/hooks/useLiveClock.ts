import { useState, useEffect } from 'react';

export const useLiveClock = (timezone: number) => {
  const getTime = () => {
    const now = Math.floor(Date.now() / 1000);
    const local = new Date((now + timezone) * 1000);
    const h = local.getUTCHours().toString().padStart(2, '0');
    const m = local.getUTCMinutes().toString().padStart(2, '0');
    const s = local.getUTCSeconds().toString().padStart(2, '0');
    return { h, m, s };
  };

  const [time, setTime] = useState(getTime);

  useEffect(() => {
    const id = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(id);
  }, [timezone]);

  return time;
};
