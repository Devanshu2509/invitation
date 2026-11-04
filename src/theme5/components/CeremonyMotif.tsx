import type { CeremonyMotif as Motif } from '../ceremonies';

/** Small line drawings for each ceremony, drawn in the current text colour. */
export default function CeremonyMotif({ motif, className = '' }: { motif: Motif; className?: string }) {
  const common = { viewBox: '0 0 64 64', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, className, 'aria-hidden': true };

  switch (motif) {
    case 'marigold':
      return (
        <svg {...common}>
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx="32" cy="17" rx="5" ry="10" transform={`rotate(${i * 30} 32 32)`} />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse key={`in${i}`} cx="32" cy="24" rx="3.2" ry="6" transform={`rotate(${i * 45 + 22} 32 32)`} />
          ))}
          <circle cx="32" cy="32" r="4" fill="currentColor" />
        </svg>
      );
    case 'henna':
      return (
        <svg {...common}>
          <path d="M32 8c10 8 14 18 10 28s-14 14-20 8 0-16 8-14 6 10 0 10" />
          <path d="M22 50c-6-2-10-8-8-14" />
          <circle cx="44" cy="14" r="2" /><circle cx="50" cy="22" r="1.6" /><circle cx="52" cy="31" r="1.2" />
          <path d="M14 20c2-4 6-6 10-5M10 30c1-3 3-5 6-6" />
        </svg>
      );
    case 'music':
      return (
        <svg {...common}>
          <path d="M24 46V16l24-6v30" />
          <circle cx="18" cy="46" r="6" /><circle cx="42" cy="40" r="6" />
          <path d="M24 24l24-6" />
          <path d="M8 22c3-2 6-2 9 0M52 50c2-2 5-2 7 0" opacity="0.7" />
        </svg>
      );
    case 'drum':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="22" rx="18" ry="6" />
          <path d="M14 22v18c0 3.3 8 6 18 6s18-2.7 18-6V22" />
          <path d="M14 30l9 14M50 30l-9 14M23 26l9 20M41 26l-9 20" opacity="0.7" />
          <path d="M44 8l-8 12M52 10l-12 10" />
        </svg>
      );
    case 'agni':
      return (
        <svg {...common}>
          <path d="M32 8c6 10 14 14 14 26a14 14 0 0 1-28 0c0-7 4-10 6-15 2 5 4 7 6 7 0-7-1-12 2-18z" />
          <path d="M32 46c-4 0-6-3-6-6 0-4 3-5 4-8 1 3 3 4 3 6 2-1 3-3 3-5 2 3 2 5 2 7 0 3-2 6-6 6z" />
          <path d="M14 54h36M20 58h24" />
        </svg>
      );
    case 'rings':
      return (
        <svg {...common}>
          <circle cx="24" cy="36" r="13" /><circle cx="40" cy="36" r="13" />
          <path d="M36 14l4-6 4 6-4 5z" fill="currentColor" />
        </svg>
      );
    case 'star':
      return (
        <svg {...common}>
          <path d="M32 6l5 17 17 5-17 5-5 17-5-17-17-5 17-5z" />
          <path d="M50 44l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
          <circle cx="14" cy="48" r="2" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M32 12c6 8 6 18 0 30-6-12-6-22 0-30z" />
          <path d="M32 42c-10-1-17-8-19-18 9 1 16 8 19 18zM32 42c10-1 17-8 19-18-9 1-16 8-19 18z" />
          <path d="M18 52h28" />
        </svg>
      );
  }
}
