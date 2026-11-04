// Shared data helpers for the Royal Indian theme's sections

export interface RoyalPerson {
  firstName: string;
  fullName: string;
  family: string;
  image: string;
}

const person = (config: any, role: 'bride' | 'groom', fallbackName: string): RoyalPerson => {
  const p = config?.principals?.find((x: any) => x.role === role) || {};
  const firstName = p.firstName || p.name || fallbackName;
  return {
    firstName,
    fullName: [p.firstName, p.lastName].filter(Boolean).join(' ') || p.name || fallbackName,
    family: p.bio || p.parents || '',
    image: p.image || '',
  };
};

export const getCouple = (config: any) => ({
  bride: person(config, 'bride', 'Bride'),
  groom: person(config, 'groom', 'Groom'),
});

/** The wedding date split for display, in Indian English formatting. */
export const getEventDate = (iso?: string) => {
  const d = iso ? new Date(iso) : null;
  if (!d || Number.isNaN(d.getTime())) return null;
  return {
    date: d,
    weekday: d.toLocaleDateString('en-IN', { weekday: 'long' }),
    day: d.toLocaleDateString('en-IN', { day: 'numeric' }),
    month: d.toLocaleDateString('en-IN', { month: 'long' }),
    year: d.toLocaleDateString('en-IN', { year: 'numeric' }),
    time: d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase(),
  };
};

/** "#" and blank links were placeholders; only real map links get a button. */
export const isRealLink = (url?: string) => !!url && url.trim() !== '' && url.trim() !== '#';
