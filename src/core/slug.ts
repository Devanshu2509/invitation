// Top-level paths used by the app's own routes (see App.tsx) and static files.
// An event with one of these slugs would never be reachable at /:slug.
const RESERVED_SLUGS = new Set([
  'login', 'signup', 'dashboard', 'demo', 'admin', 'editor',
  'api', 'assets', 'songs', 'src', 'public', 'static',
]);

/** Normalises typed input into a URL-safe slug while the user is typing. */
export const sanitizeSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-{2,}/g, '-');

const MAX_SLUG_LENGTH = 60;

/** Turns a title into a finished slug: "Anjali & Devanshu's Wedding" → "anjali-and-devanshus-wedding". */
export const slugify = (text: string) => {
  const slug = text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // drop accents: é → e
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (slug.length <= MAX_SLUG_LENGTH) return slug;
  // Cut at a word boundary rather than mid-word
  const cut = slug.slice(0, MAX_SLUG_LENGTH);
  return cut.includes('-') ? cut.slice(0, cut.lastIndexOf('-')) : cut;
};

// "Anjali weds Devanshu", "Anjali & Devanshu", "Anjali and Devanshu"
const COUPLE_PATTERN = /^\s*([\p{L}]+)(?:\s+[\p{L}]+)?\s+(?:weds|and|&|\+|with)\s+([\p{L}]+)/iu;

/** A few alternative links built from the title, the occasion and the year. */
export const suggestSlugs = (title: string, occasion: string, year = new Date().getFullYear()) => {
  const base = slugify(title);
  if (!base) return [];
  const words = base.split('-');
  const ideas: string[] = [];

  // Look for the couple at the start, or after "... of" ("The Grand Reception of Rahul and Priya")
  const afterOf = title.split(/\s+of\s+/i).pop() || '';
  const couple = title.match(COUPLE_PATTERN) || afterOf.match(COUPLE_PATTERN);
  if (couple) {
    const [a, b] = [slugify(couple[1]), slugify(couple[2])];
    if (a && b) {
      ideas.push(`${a}-weds-${b}`, `${a}-and-${b}`, `${a}-${b}-${year}`, `${a}${b}`);
    }
  }

  // Long titles make long links; offer a short form built from the first few words
  const short = words.length > 5 ? words.slice(0, 4).join('-') : base;
  if (short !== base) ideas.push(short);
  if (!words.includes(String(year))) ideas.push(`${short}-${year}`);
  if (!words.includes(occasion)) ideas.push(`${short}-${occasion}`);
  if (words[0] !== 'the' && words[0] !== 'our') ideas.push(`our-${short}`);

  return [...new Set(ideas.map(slugify))]
    .filter((s) => s !== base && !getSlugError(s))
    .slice(0, 4);
};

/** Returns an error message, or null if the slug can be used. */
export const getSlugError = (slug: string): string | null => {
  if (!slug) return null;
  if (slug.length < 3) return 'Use at least 3 characters.';
  if (slug.length > 60) return 'Use at most 60 characters.';
  if (slug.startsWith('-') || slug.endsWith('-')) return 'The link cannot start or end with a hyphen.';
  if (RESERVED_SLUGS.has(slug)) return `"${slug}" is reserved. Please choose a different link.`;
  return null;
};
