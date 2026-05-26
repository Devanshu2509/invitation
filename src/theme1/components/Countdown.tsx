import { useState, useEffect } from 'react';

export default function Countdown({ config = {}, props = {} }: any) {
  const targetDate = config?.global?.date || new Date().toISOString();
  const [timeLeft, setTimeLeft] = useState<any>(calculateTimeLeft());

  function calculateTimeLeft() {
    const d = new Date(targetDate);
    if (isNaN(d.getTime())) return {};

    const difference = +d - +new Date();
    let timeLeft: any = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  }

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timerComponents: any[] = [];

  Object.keys(timeLeft).forEach((interval) => {
    timerComponents.push(
      <div key={interval} className="flex flex-col items-center mx-2 md:mx-6">
        <span className="text-4xl md:text-6xl font-serif text-[var(--theme-primary)]">
          {timeLeft[interval].toString().padStart(2, '0')}
        </span>
        <span className="text-[10px] md:text-xs uppercase tracking-widest text-[var(--theme-secondary)] mt-2 font-medium">
          {interval}
        </span>
      </div>
    );
  });

  return (
    <section className="py-20 bg-[var(--theme-primary)]/5 border-y border-[var(--theme-secondary)]/20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-xl md:text-2xl font-serif text-gray-500 italic mb-10">
          {props.heading || "Counting down to the Big Day"}
        </h2>
        <div className="flex justify-center items-center divide-x divide-[var(--theme-secondary)]/30">
          {timerComponents.length ? timerComponents : (
            <span className="text-3xl font-serif text-[var(--theme-primary)]">The Wedding Day is here!</span>
          )}
        </div>
      </div>
    </section>
  );
}