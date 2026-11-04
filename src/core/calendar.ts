// Calendar and map links for ceremonies. Times are kept "floating" (no time zone), so
// 7:00 PM on the invitation is 7:00 PM in every guest's calendar, wherever their phone is set.

const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11,
};

/** Reads dates written the way hosts type them: "Fri, 23 Oct 2026", "Oct 24, 2026", "2026-10-24", "24/10/2026". */
const parseDay = (text?: string): { y: number; m: number; d: number } | null => {
  if (!text) return null;
  const t = text.toLowerCase();
  let match = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (match) return { y: +match[1], m: +match[2] - 1, d: +match[3] };
  match = t.match(/(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/); // Indian order: day/month/year
  if (match) return { y: +match[3], m: +match[2] - 1, d: +match[1] };
  match = t.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]{3,})\.?,?\s+(\d{4})/); // 23 Oct 2026
  if (match && MONTHS[match[2].slice(0, 4)] !== undefined) return { y: +match[3], m: MONTHS[match[2].slice(0, 4)], d: +match[1] };
  if (match && MONTHS[match[2].slice(0, 3)] !== undefined) return { y: +match[3], m: MONTHS[match[2].slice(0, 3)], d: +match[1] };
  match = t.match(/([a-z]{3,})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/); // Oct 24, 2026
  if (match && MONTHS[match[1].slice(0, 3)] !== undefined) return { y: +match[3], m: MONTHS[match[1].slice(0, 3)], d: +match[2] };
  return null;
};

/** "7:00 PM", "7 pm", "19:30" → hours and minutes. */
const parseTime = (text?: string): { h: number; min: number } | null => {
  if (!text) return null;
  const match = text.trim().toLowerCase().match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/);
  if (!match) return null;
  let h = +match[1];
  const min = match[2] ? +match[2] : 0;
  if (match[3] === 'pm' && h < 12) h += 12;
  if (match[3] === 'am' && h === 12) h = 0;
  if (h > 23 || min > 59) return null;
  return { h, min };
};

export interface CeremonyTiming {
  start: Date;
  end: Date;
  allDay: boolean;
}

/**
 * Works out when a ceremony happens. Falls back to the invitation's main date when the
 * ceremony's own date can't be read; assumes three hours when no end time is given.
 */
export const ceremonyTiming = (dateText?: string, timeText?: string, fallbackIso?: string): CeremonyTiming | null => {
  let day = parseDay(dateText);
  if (!day && fallbackIso) {
    const f = new Date(fallbackIso);
    if (!Number.isNaN(f.getTime())) day = { y: f.getFullYear(), m: f.getMonth(), d: f.getDate() };
  }
  if (!day) return null;
  const time = parseTime(timeText);
  const start = new Date(day.y, day.m, day.d, time?.h ?? 0, time?.min ?? 0);
  const end = time ? new Date(start.getTime() + 3 * 60 * 60 * 1000) : new Date(day.y, day.m, day.d + 1);
  return { start, end, allDay: !time };
};

const pad = (n: number) => String(n).padStart(2, '0');
const stamp = (d: Date, allDay: boolean) =>
  allDay
    ? `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
    : `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

export interface CalendarEvent {
  title: string;
  timing: CeremonyTiming;
  location?: string;
  details?: string;
}

export const googleCalendarUrl = ({ title, timing, location, details }: CalendarEvent) => {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${stamp(timing.start, timing.allDay)}/${stamp(timing.end, timing.allDay)}`,
  });
  if (location) params.set('location', location);
  if (details) params.set('details', details);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

// Commas, semicolons and backslashes have meaning in .ics text, so they are escaped
const icsText = (s: string) => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');

/** An .ics file link: Apple Calendar, Outlook and most phone calendars open it. */
export const icsHref = ({ title, timing, location, details }: CalendarEvent) => {
  const dateProp = (name: string, d: Date) => (timing.allDay ? `${name};VALUE=DATE:${stamp(d, true)}` : `${name}:${stamp(d, false)}`);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aamantran//Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(timing.start, false)}-${Math.random().toString(36).slice(2)}@aamantran`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
    dateProp('DTSTART', timing.start),
    dateProp('DTEND', timing.end),
    `SUMMARY:${icsText(title)}`,
    location ? `LOCATION:${icsText(location)}` : '',
    details ? `DESCRIPTION:${icsText(details)}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean);
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`;
};

/** A Google Maps link: the host's own map link if they added one, otherwise a search for the venue. */
export const directionsUrl = (mapsUrl?: string, venue?: string, area?: string) => {
  if (mapsUrl && mapsUrl.trim() && mapsUrl.trim() !== '#') return mapsUrl.trim();
  const query = [venue, area].filter((s) => s && s.trim()).join(', ');
  return query ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` : null;
};
