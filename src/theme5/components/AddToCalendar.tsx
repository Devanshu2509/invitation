import { useEffect, useRef, useState } from 'react';
import { googleCalendarUrl, icsHref, type CalendarEvent } from '../../core/calendar';

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

interface AddToCalendarProps {
  event: CalendarEvent;
  /** 'light' sits on ivory cards, 'dark' on the maroon sections */
  tone?: 'light' | 'dark';
  fileName?: string;
}

/** "Add to calendar" with a small menu: Google Calendar, or a file Apple and Outlook open. */
export default function AddToCalendar({ event, tone = 'light', fileName = 'invitation' }: AddToCalendarProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const buttonClass = tone === 'dark'
    ? 'border-[var(--theme-secondary)]/60 text-[var(--theme-secondary)] hover:bg-white/5'
    : 'border-[var(--theme-primary)]/40 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/5';
  const itemClass = 'flex items-center min-h-11 px-4 text-sm text-[var(--theme-text-primary)] hover:bg-[var(--theme-background)] font-brand-body';

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-2 min-h-11 px-5 rounded-full border text-xs tracking-[0.18em] uppercase font-brand-body transition-colors cursor-pointer ${buttonClass}`}
      >
        <CalendarIcon />
        Add to calendar
      </button>
      {open && (
        <div role="menu" className="absolute z-30 left-0 mt-2 w-60 overflow-hidden rounded-2xl bg-white border border-[var(--theme-secondary)]/40 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)] text-left">
          <a role="menuitem" href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={itemClass}>
            Google Calendar
          </a>
          <a role="menuitem" href={icsHref(event)} download={`${fileName}.ics`} onClick={() => setOpen(false)} className={`${itemClass} border-t border-[var(--theme-secondary)]/20`}>
            Apple, Outlook &amp; others
          </a>
        </div>
      )}
    </div>
  );
}
