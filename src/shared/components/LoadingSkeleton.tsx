import React from 'react';
import { motion } from 'framer-motion';

const pulse = {
  animate: { opacity: [0.3, 0.6, 0.3] },
  transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' as const },
};

export const LoadingSkeleton: React.FC = () => (
  <motion.div
    className="loading-skeleton"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <div className="skeleton-card">
      <motion.div className="skeleton-city" {...pulse} />
      <motion.div
        className="skeleton-icon"
        animate={{ rotate: 360, opacity: [0.2, 0.4, 0.2] }}
        transition={{ rotate: { duration: 3, repeat: Infinity, ease: 'linear' }, opacity: { duration: 2, repeat: Infinity } }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" width="64" height="64">
          <circle cx="12" cy="12" r="5"/>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>
      </motion.div>
      <motion.div className="skeleton-temp" {...pulse} />
      <motion.div className="skeleton-desc" {...{ ...pulse, transition: { ...pulse.transition, delay: 0.2 } }} />
      <div className="skeleton-details">
        {[0,1,2,3].map(i => (
          <motion.div key={i} className="skeleton-detail-card"
            animate={{ opacity: [0.2, 0.45, 0.2] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 }}
          />
        ))}
      </div>
    </div>
  </motion.div>
);
