import React, { useState, useEffect } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';

export default function Countdown({ props }: any) {
  const { config } = useBuilderStore();
  const heading = props?.heading || "The Celebration Begins In";
  const targetDate = props?.targetDate || config.global.date;
  
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="py-32 bg-[var(--theme-background)]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-serif text-[var(--theme-secondary)] mb-20 italic font-light tracking-wide">
          {heading}
        </h2>
        
        <div className="flex justify-center gap-10 md:gap-20">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hrs" />
          <TimeUnit value={timeLeft.minutes} label="Min" />
          <TimeUnit value={timeLeft.seconds} label="Sec" />
        </div>
      </div>
    </section>
  );
}

function TimeUnit({ value, label }: any) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-4xl md:text-7xl font-serif text-[var(--theme-primary)] font-extralight mb-4">
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-secondary)] opacity-50">
        {label}
      </div>
    </div>
  );
}
