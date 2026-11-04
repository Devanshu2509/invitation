import { useState, useEffect } from 'react';
import { Mandala } from '../../components/ui/Ornaments';
import { getEventDate, getCouple } from '../royalUtils';
import AddToCalendar from './AddToCalendar';
import { getSkin, scriptProps } from '../skins';

const UNITS = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
] as const;

const timeLeftUntil = (target: string) => {
  const d = new Date(target);
  const difference = +d - Date.now();
  if (Number.isNaN(d.getTime()) || difference <= 0) return null;
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

export default function Countdown({ config = {}, props = {} }: any) {
  const targetDate = props.targetDate || config?.global?.date || '';
  const [timeLeft, setTimeLeft] = useState(() => timeLeftUntil(targetDate));
  const when = getEventDate(targetDate);
  const { bride, groom } = getCouple(config);
  const skin = getSkin(config?.theme?.id);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(timeLeftUntil(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="royal-night relative overflow-hidden py-20 md:py-24 text-center">
      <div className={`absolute inset-0 ${skin.pattern}`} aria-hidden="true" />
      <Mandala className="absolute -right-32 -top-32 w-80 h-80 text-[var(--theme-secondary)] opacity-15 animate-slow-spin" petals={20} />

      <div className="relative max-w-3xl mx-auto px-5">
        <p {...scriptProps(skin)} className="text-[var(--theme-secondary)] text-lg">{skin.muhurat}</p>
        <h2 className="mt-2 font-brand-accent text-[#FFF8EC] text-[clamp(2.4rem,10vw,3.6rem)] leading-tight">
          {props.heading || 'Counting down to the big day'}
        </h2>

        {timeLeft ? (
          <div className="mt-10 grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto">
            {UNITS.map(({ key, label }) => (
              <div key={key} className="flex flex-col items-center">
                {/* Arched tile, like a palace window */}
                <div className="relative w-full aspect-[3/4] rounded-t-[999px] rounded-b-lg bg-gradient-to-b from-[#FFF8EC] to-[#EADBC0] border border-[var(--theme-secondary)] shadow-[0_14px_28px_-10px_rgba(0,0,0,0.6)] flex items-center justify-center">
                  <div className="absolute inset-[4px] rounded-t-[999px] rounded-b-md border border-[var(--theme-secondary)]/35" aria-hidden="true" />
                  <span className="relative mt-3 font-brand-heading text-[var(--theme-primary)] text-[clamp(1.6rem,8vw,2.6rem)] tabular-nums">
                    {String(timeLeft[key]).padStart(2, '0')}
                  </span>
                </div>
                <span className="mt-3 text-[9px] sm:text-[11px] tracking-[0.22em] uppercase text-[var(--theme-secondary)] font-brand-body">{label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-8 font-brand-heading italic text-2xl text-[var(--theme-secondary)]">The celebrations have begun!</p>
        )}

        {when && (
          <p className="mt-10 text-[11px] tracking-[0.25em] uppercase text-[#FFF8EC]/70 font-brand-body">
            {when.weekday}, {when.day} {when.month} {when.year} · {when.time}
          </p>
        )}
        {when && (
          <div className="mt-6">
            <AddToCalendar
              tone="dark"
              fileName="wedding"
              event={{
                title: `${bride.firstName} & ${groom.firstName}'s wedding`,
                timing: { start: when.date, end: new Date(when.date.getTime() + 4 * 60 * 60 * 1000), allDay: false },
                location: config?.global?.location || undefined,
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
