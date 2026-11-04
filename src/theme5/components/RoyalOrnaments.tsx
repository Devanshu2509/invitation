import { Mandala } from '../../components/ui/Ornaments';

/** Gold lotus between two fading rules. */
export const RoyalDivider = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-3 text-[var(--theme-secondary)] ${className}`} aria-hidden="true">
    <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-current opacity-70" />
    <svg viewBox="0 0 40 20" className="w-9 h-[18px]" fill="currentColor">
      <path d="M20 1 C 24 6, 24 12, 20 18 C 16 12, 16 6, 20 1 Z" />
      <path d="M20 18 C 13 16, 9 11, 8 5 C 13 8, 17 12, 20 18 Z" opacity="0.8" />
      <path d="M20 18 C 27 16, 31 11, 32 5 C 27 8, 23 12, 20 18 Z" opacity="0.8" />
      <circle cx="3" cy="13" r="1.4" />
      <circle cx="37" cy="13" r="1.4" />
    </svg>
    <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-current opacity-70" />
  </div>
);

/**
 * A portrait in a jharokha arch with a double gold border.
 * Without a photo it shows the person's initial as a royal monogram.
 */
export const ArchPortrait = ({ image, name, tilt = 0 }: { image: string; name: string; tilt?: number }) => (
  <div className="relative w-full">
    <div
      className="absolute -inset-2 sm:-inset-3 rounded-t-[999px] rounded-b-2xl border border-[var(--theme-secondary)]/50"
      style={{ transform: `rotate(${tilt}deg)` }}
      aria-hidden="true"
    />
    <div className="relative aspect-[3/4] rounded-t-[999px] rounded-b-xl overflow-hidden border-2 border-[var(--theme-secondary)] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]">
      {image ? (
        <img src={image} alt={name} loading="lazy" className="w-full h-full object-cover" />
      ) : (
        <div className="royal-night w-full h-full flex items-center justify-center relative">
          <Mandala className="absolute w-[120%] aspect-square text-[var(--theme-secondary)] opacity-25" petals={16} />
          <span className="relative font-brand-accent text-[var(--theme-secondary)] text-7xl sm:text-8xl leading-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
            {name.charAt(0)}
          </span>
        </div>
      )}
    </div>
  </div>
);
