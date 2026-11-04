// Envelope emblems for the regional skins, drawn in the current text colour.

/** Kuthu vilakku: the tall brass lamp lit at South Indian ceremonies. */
export const LampEmblem = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 120 160" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {/* Flames */}
    <path d="M60 8c5 7 7 12 0 20-7-8-5-13 0-20z" fill="currentColor" />
    <path d="M34 34c4 5 5 9 0 15-5-6-4-10 0-15zM86 34c4 5 5 9 0 15-5-6-4-10 0-15z" fill="currentColor" opacity="0.85" />
    {/* Bowl with five spouts */}
    <path d="M22 52c8 10 24 15 38 15s30-5 38-15" />
    <path d="M22 52h76M34 52l-6-4M86 52l6-4M60 52v-6" />
    {/* Stem with rings */}
    <path d="M60 67v58" />
    <ellipse cx="60" cy="78" rx="9" ry="3.5" />
    <ellipse cx="60" cy="96" rx="12" ry="4.5" />
    <ellipse cx="60" cy="112" rx="8" ry="3" />
    {/* Base */}
    <path d="M34 140c4-9 14-15 26-15s22 6 26 15z" />
    <path d="M26 148h68" />
    <path d="M30 154h60" opacity="0.7" />
  </svg>
);

/** Shankha (conch), blown at Bengali weddings, with alpana dots. */
export const ConchEmblem = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 140 140" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M38 98c-12-14-12-38 6-54 16-14 42-16 58-4 12 9 16 24 10 36-5 10-16 14-26 12" />
    <path d="M86 88c-9-1-16-8-15-17 1-8 9-13 17-11 6 2 9 8 7 13" />
    <path d="M38 98c10 6 26 8 38 4l16 18-8 6-20-14" />
    <path d="M50 58c6-6 14-9 22-8M46 72c4-6 10-10 18-11M48 86c3-4 7-7 12-8" opacity="0.75" />
    <circle cx="20" cy="40" r="3" fill="currentColor" /><circle cx="120" cy="34" r="3" fill="currentColor" />
    <circle cx="16" cy="100" r="2.4" fill="currentColor" /><circle cx="124" cy="104" r="2.4" fill="currentColor" />
    <path d="M10 70c6-4 12-4 18 0M112 70c6-4 12-4 18 0" opacity="0.7" />
  </svg>
);

/** A phulkari motif: the eight-pointed embroidered flower of Punjabi shawls. */
export const PhulkariEmblem = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 140 140" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d="M70 70l-9-30 9-26 9 26z" transform={`rotate(${i * 45} 70 70)`} fill="currentColor" fillOpacity={i % 2 ? 0.35 : 0.85} />
    ))}
    <rect x="58" y="58" width="24" height="24" transform="rotate(45 70 70)" fill="currentColor" />
    <circle cx="70" cy="70" r="5" fill="#fff" fillOpacity="0.85" stroke="none" />
    {[[18, 18], [122, 18], [18, 122], [122, 122]].map(([x, y]) => (
      <path key={`${x}-${y}`} d={`M${x} ${y - 8}l8 8-8 8-8-8z`} fill="currentColor" fillOpacity="0.6" />
    ))}
  </svg>
);
