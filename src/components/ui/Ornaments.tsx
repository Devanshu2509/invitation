import { useId } from 'react';

/** Line-drawn mandala in the current text colour. */
export const Mandala = ({ className = '', petals = 16 }: { className?: string; petals?: number }) => {
  const step = 360 / petals;
  return (
    <svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <circle r="96" strokeWidth="0.6" />
      <circle r="90" strokeWidth="0.4" strokeDasharray="1 3" />
      {Array.from({ length: petals }, (_, i) => (
        <g key={i} transform={`rotate(${i * step})`}>
          <path d="M0 -86 C 10 -70, 10 -56, 0 -46 C -10 -56, -10 -70, 0 -86 Z" strokeWidth="0.7" />
          <path d="M0 -80 L0 -52" strokeWidth="0.4" />
          <circle cy="-40" r="1.6" strokeWidth="0.5" />
        </g>
      ))}
      <circle r="36" strokeWidth="0.6" />
      {Array.from({ length: petals / 2 }, (_, i) => (
        <path key={i} transform={`rotate(${i * step * 2 + step / 2})`} d="M0 -34 C 7 -24, 7 -16, 0 -10 C -7 -16, -7 -24, 0 -34 Z" strokeWidth="0.6" />
      ))}
      <circle r="8" strokeWidth="0.6" />
      <circle r="3" strokeWidth="0.6" />
    </svg>
  );
};

/** Small gold rule with a central lotus bud. */
export const OrnamentDivider = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-4 text-gold ${className}`} aria-hidden="true">
    <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-current opacity-60" />
    <svg viewBox="0 0 40 20" className="w-9 h-[18px]" fill="none" stroke="currentColor" strokeWidth="0.9">
      <path d="M20 2 C 24 7, 24 12, 20 18 C 16 12, 16 7, 20 2 Z" />
      <path d="M20 18 C 13 16, 9 11, 8 6 C 13 8, 17 12, 20 18 Z" />
      <path d="M20 18 C 27 16, 31 11, 32 6 C 27 8, 23 12, 20 18 Z" />
      <circle cx="3" cy="13" r="1.2" fill="currentColor" />
      <circle cx="37" cy="13" r="1.2" fill="currentColor" />
    </svg>
    <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-current opacity-60" />
  </div>
);

// Pointed (mehrab) arch in a 0–1 box
const ARCH_PATH = 'M0,1 V0.36 C0,0.2 0.22,0.11 0.4,0.06 Q0.48,0.035 0.5,0 Q0.52,0.035 0.6,0.06 C0.78,0.11 1,0.2 1,0.36 V1 Z';

/** Content clipped to a mehrab arch with a fine gold outline. */
export const ArchFrame = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <div className={`relative ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id={`arch-${id}`} clipPathUnits="objectBoundingBox">
          <path d={ARCH_PATH} />
        </clipPath>
      </svg>
      <div className="w-full h-full" style={{ clipPath: `url(#arch-${id})` }}>
        {children}
      </div>
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] text-gold pointer-events-none" fill="none" aria-hidden="true">
        <path d={ARCH_PATH} stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.7" />
      </svg>
    </div>
  );
};

/** The Aamantran wordmark. `tone` picks colours for light or dark surfaces. */
export const Wordmark = ({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) => (
  <span className={`inline-flex items-center gap-3 ${className}`}>
    <Mandala petals={12} className={`w-9 h-9 ${tone === 'dark' ? 'text-maroon' : 'text-gold-light'}`} />
    <span className="flex flex-col leading-none">
      <span className={`font-display text-[1.6rem] font-semibold tracking-[0.04em] ${tone === 'dark' ? 'text-maroon' : 'text-ivory'}`}>
        Aamantran
      </span>
      <span className={`font-deva text-[0.72rem] mt-0.5 tracking-wide ${tone === 'dark' ? 'text-gold' : 'text-gold-light'}`}>
        आमंत्रण
      </span>
    </span>
  </span>
);
