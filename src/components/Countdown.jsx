import React, { useState, useEffect } from 'react';

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(targetDate || '2026-09-15T19:30:00');
      const now = new Date();
      const diff = target - now;

      if (diff > 0) {
        setLeftTime({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        setLeftTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  function setLeftTime(obj) {
    setTimeLeft(obj);
  }

  return (
    <div className="countdown-box">
      <div className="countdown-item">
        <div className="countdown-number">{timeLeft.days}</div>
        <div className="countdown-label">GÜN</div>
      </div>
      <div className="countdown-item">
        <div className="countdown-number">{timeLeft.hours.toString().padStart(2, '0')}</div>
        <div className="countdown-label">SAAT</div>
      </div>
      <div className="countdown-item">
        <div className="countdown-number">{timeLeft.minutes.toString().padStart(2, '0')}</div>
        <div className="countdown-label">DAKİKA</div>
      </div>
      <div className="countdown-item">
        <div className="countdown-number">{timeLeft.seconds.toString().padStart(2, '0')}</div>
        <div className="countdown-label">SANİYE</div>
      </div>
    </div>
  );
}
