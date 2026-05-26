import React, { useState, useEffect, useRef } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';

export default function Countdown({ props }: any) {
  const { config } = useBuilderStore();
  const heading = props?.heading || "The Big Day Is Coming";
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
    <section className="py-24 bg-[var(--theme-background)] px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-serif text-[var(--theme-textPrimary)] mb-16 italic">{heading}</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <TimeUnit value={timeLeft.minutes} label="Minutes" />
          <TimeUnit value={timeLeft.seconds} label="Seconds" />
        </div>
      </div>
    </section>
  );
}

function TimeUnit({ value, label }: any) {
  return (
    <div className="bg-[var(--theme-surface)] p-8 rounded-[32px] shadow-lg shadow-pink-100/10 border border-pink-50">
      <div className="text-4xl md:text-6xl font-serif text-[var(--theme-primary)] mb-2 italic">
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-textSecondary)] opacity-60">
        {label}
      </div>
    </div>
  );
}
