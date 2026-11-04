interface MusicToggleProps {
  isMuted: boolean;
  /** True only once the song is actually audible. Falls back to `!isMuted` for older callers. */
  isPlaying?: boolean;
  onToggle: () => void;
}

// Equaliser bar heights (as a share of the icon box) and their animation offsets
const BARS = [
  { height: 0.55, delay: 0 },
  { height: 1, delay: 180 },
  { height: 0.75, delay: 360 },
  { height: 0.9, delay: 90 },
];

export default function MusicToggle({ isMuted, isPlaying, onToggle }: MusicToggleProps) {
  const playing = isPlaying ?? !isMuted;

  return (
    <button
      onClick={onToggle}
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[300] w-14 h-14 rounded-full bg-gradient-to-br from-[#8E1A1D] via-[#7B1113] to-[#4A0A0B] text-[#E9C877] shadow-[0_10px_24px_rgba(74,10,11,0.45)] hover:scale-105 active:scale-95 transition-transform duration-300 group"
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
    >
      {/* Double gold ring, like the border of a wedding card */}
      <span className="absolute inset-0 rounded-full border-2 border-[#D4AF37]" aria-hidden="true" />
      <span className="absolute inset-[5px] rounded-full border border-[#D4AF37]/45" aria-hidden="true" />

      {/* A slowly turning ring of dots while the song plays */}
      <svg
        viewBox="0 0 56 56"
        className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${playing ? 'opacity-100 animate-[spin_12s_linear_infinite]' : 'opacity-0'}`}
        aria-hidden="true"
      >
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * Math.PI * 2) / 12;
          return <circle key={i} cx={28 + Math.cos(angle) * 21.5} cy={28 + Math.sin(angle) * 21.5} r="0.9" fill="#E9C877" opacity="0.7" />;
        })}
      </svg>

      <span className="relative flex items-center justify-center w-full h-full">
        {playing ? (
          // Playing: a dancing equaliser
          <span className="flex items-end gap-[3px] h-[18px]" aria-hidden="true">
            {BARS.map((bar, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full bg-gradient-to-t from-[#C9973D] to-[#F3DFA8] origin-bottom motion-safe:animate-[eq_1s_ease-in-out_infinite]"
                style={{ height: `${bar.height * 100}%`, animationDelay: `${bar.delay}ms` }}
              />
            ))}
          </span>
        ) : (
          // Paused: a music note with a soft slash
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
            <path d="M3 3l18 18" className="opacity-80" />
          </svg>
        )}
      </span>

      {/* Gentle invitation to tap, only before the music has started (not after a deliberate mute) */}
      {!playing && !isMuted && (
        <span className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/60 motion-safe:animate-ping pointer-events-none" aria-hidden="true" />
      )}
    </button>
  );
}
