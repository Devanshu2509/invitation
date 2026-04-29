import { useState, useEffect } from 'react';

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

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
    // Only re-run the timeout setup if the targetDate changes
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]); // Re-trigger effect when timeLeft updates

  const timerComponents = [];

  Object.keys(timeLeft).forEach((interval) => {
    timerComponents.push(
      <div key={interval} className="flex flex-col items-center mx-2 md:mx-6">
        <span className="text-4xl md:text-6xl font-cormorant text-[#7B1113]">
          {/* Pad single digits with a zero (e.g., "09" instead of "9") */}
          {timeLeft[interval].toString().padStart(2, '0')}
        </span>
        <span className="text-[10px] md:text-xs uppercase tracking-widest text-[#D4AF37] mt-2 font-koulen font-medium">
          {interval}
        </span>
      </div>
    );
  });

  return (
    <section className="py-20 bg-[#7B1113]/5 border-y border-[#D4AF37]/20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-xl md:text-2xl font-cormorant text-gray-500 italic mb-10">Counting down to the Big Day</h2>
        <div className="flex justify-center items-center divide-x divide-[#D4AF37]/30">
          {timerComponents.length ? timerComponents : (
            <span className="text-3xl font-cormorant text-[#7B1113]">The Wedding Day is here!</span>
          )}
        </div>
      </div>
    </section>
  );
}