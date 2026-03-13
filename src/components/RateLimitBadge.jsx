import React, { useState, useEffect } from 'react';
import { getRateLimit } from '../api/github';

const RateLimitBadge = ({ className = '' }) => {
  const [rateLimit, setRateLimit] = useState(null);

  useEffect(() => {
    const checkLimit = async () => {
      try {
        const res = await getRateLimit();
        setRateLimit(res.resources.core);
      } catch (e) {
        console.warn('Could not fetch rate limit', e);
      }
    };
    checkLimit();
    
    // Optional polling every 60 seconds
    const interval = setInterval(checkLimit, 60000);
    return () => clearInterval(interval);
  }, []);

  if (!rateLimit) return null;

  const isLow = rateLimit.remaining < 20;

  return (
    <div className={`px-4 py-2 bg-github-card border border-github-border rounded-full text-xs font-medium text-github-muted flex items-center shadow-lg backdrop-blur-md transition-all ${className}`}>
      <span className={`w-2 h-2 rounded-full mr-2 ${isLow ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)] animate-pulse' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'}`}></span>
      <span className="hidden sm:inline mr-1">API Rate Limit:</span> 
      <span className={isLow ? 'text-red-400 font-bold' : 'text-white font-semibold'}>{rateLimit.remaining}</span>
      <span className="mx-1 text-github-muted/50">/</span>
      <span>{rateLimit.limit}</span>
    </div>
  );
};

export default RateLimitBadge;
