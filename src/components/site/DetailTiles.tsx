import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { MapPin } from 'lucide-react';
import { Mandala } from '../ui/Ornaments';
import { Reveal } from '../ui/Reveal';

// Sixty days from the first visit, so the countdown always has something to count
const COUNTDOWN_TARGET = Date.now() + 60 * 24 * 60 * 60 * 1000;

const Countdown = () => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const total = Math.max(0, COUNTDOWN_TARGET - now);
  const parts = [
    { label: 'Days', value: Math.floor(total / 86400000) },
    { label: 'Hours', value: Math.floor(total / 3600000) % 24 },
    { label: 'Mins', value: Math.floor(total / 60000) % 60 },
    { label: 'Secs', value: Math.floor(total / 1000) % 60 },
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {parts.map((part) => (
        <div key={part.label} className="rounded-2xl bg-white/[0.06] border border-gold-light/20 py-3 text-center">
          <p className="font-display text-3xl sm:text-4xl text-gold-pale tabular-nums leading-none">{String(part.value).padStart(2, '0')}</p>
          <p className="text-[0.58rem] tracking-[0.2em] uppercase text-ivory/50 mt-1.5">{part.label}</p>
        </div>
      ))}
    </div>
  );
};

const CEREMONIES = [
  { name: 'Haldi', time: '10:00 AM', place: 'Courtyard' },
  { name: 'Mehendi', time: '4:00 PM', place: 'Garden lawns' },
  { name: 'Sangeet', time: '8:00 PM', place: 'Durbar hall' },
  { name: 'Pheras', time: '9:30 PM', place: 'Mandap' },
];

/** Feature showcase: each tile is a small working piece of a real invitation. */
export default function DetailTiles() {
  const demoUrl = `${window.location.origin}/demo/royal-indian`;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
      {/* Wax seal */}
      <Reveal className="lg:col-span-2 panel p-7 flex flex-col items-center text-center overflow-hidden">
        <div className="relative w-28 h-28 my-4 animate-float">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#D42B3E,#8E1222_55%,#5A0A15)] shadow-[0_14px_30px_-8px_rgba(110,10,25,0.7),inset_0_-6px_12px_rgba(0,0,0,0.35),inset_0_4px_8px_rgba(255,255,255,0.25)]" />
          <Mandala petals={12} className="absolute inset-4 w-20 h-20 text-[#F6C9CF]/70" />
        </div>
        <h3 className="font-display text-2xl text-maroon-deep mt-2">Sealed like a real card</h3>
        <p className="text-sm text-ink-soft font-light mt-2 leading-relaxed">Guests break a wax seal to open your invitation, just as they would by hand.</p>
      </Reveal>

      {/* Music */}
      <Reveal delay={80} className="lg:col-span-2 rounded-[22px] bg-royal-night text-ivory p-7 flex flex-col overflow-hidden">
        <div className="flex items-end gap-1.5 h-20 my-4 mx-auto" aria-hidden="true">
          {[0.9, 0.5, 1, 0.7, 0.4, 0.85, 0.6, 1, 0.5, 0.75, 0.45, 0.9].map((h, i) => (
            <span
              key={i}
              className="w-2 rounded-full bg-gradient-to-t from-gold to-gold-pale origin-bottom motion-safe:animate-[eq_1.2s_ease-in-out_infinite]"
              style={{ height: `${h * 100}%`, animationDelay: `${i * 90}ms` }}
            />
          ))}
        </div>
        <h3 className="font-display text-2xl text-center">Music that sets the mood</h3>
        <p className="text-sm text-ivory/65 font-light mt-2 text-center leading-relaxed">A shehnai, a family favourite or your own song plays as they read.</p>
      </Reveal>

      {/* QR */}
      <Reveal delay={160} className="sm:col-span-2 lg:col-span-2 panel p-7 flex flex-col items-center text-center">
        <div className="p-3 bg-white rounded-2xl border border-sandal my-2">
          <QRCodeSVG value={demoUrl} size={112} fgColor="#3E0A12" level="M" />
        </div>
        <h3 className="font-display text-2xl text-maroon-deep mt-3">A QR for printed cards</h3>
        <p className="text-sm text-ink-soft font-light mt-2 leading-relaxed">Scan this with your phone to open a live invitation right now.</p>
      </Reveal>

      {/* Ceremonies */}
      <Reveal className="sm:col-span-2 lg:col-span-3 panel p-7">
        <p className="eyebrow">Your celebration, in order</p>
        <h3 className="font-display text-3xl text-maroon-deep mt-2">Every ceremony, every venue</h3>
        <ol className="mt-6 relative">
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-gold via-gold/50 to-transparent" aria-hidden="true" />
          {CEREMONIES.map((ceremony) => (
            <li key={ceremony.name} className="relative flex items-center gap-4 py-2.5">
              <span className="w-[15px] h-[15px] rounded-full border-2 border-gold bg-ivory shrink-0 z-10" />
              <span className="font-display text-xl text-ink flex-1">{ceremony.name}</span>
              <span className="text-xs text-ink-soft text-right">
                {ceremony.time}
                <span className="hidden sm:inline"> · {ceremony.place}</span>
              </span>
              <MapPin className="w-4 h-4 text-gold shrink-0" strokeWidth={1.5} />
            </li>
          ))}
        </ol>
      </Reveal>

      {/* Countdown */}
      <Reveal delay={80} className="sm:col-span-2 lg:col-span-3 rounded-[22px] bg-royal-night text-ivory p-7 flex flex-col justify-between gap-6 relative overflow-hidden">
        <Mandala className="absolute -right-16 -top-16 w-64 h-64 text-gold-light/10 animate-slow-spin" petals={20} />
        <div className="relative">
          <p className="eyebrow !text-gold-light">Shubh muhurat</p>
          <h3 className="font-display text-3xl mt-2">A countdown to the day</h3>
          <p className="text-sm text-ivory/65 font-light mt-2">Ticking live on every invitation, for every guest.</p>
        </div>
        <div className="relative"><Countdown /></div>
      </Reveal>
    </div>
  );
}
