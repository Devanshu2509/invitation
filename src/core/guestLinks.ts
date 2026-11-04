// Personal invitation links: /<slug>?to=Sharma%20Parivar greets that family by name.

const MAX_NAME_LENGTH = 60;

/** The guest's name from a personal link, cleaned up; empty when the link isn't personal. */
export const guestNameFromSearch = (search: URLSearchParams) =>
  Array.from(search.get('to') || '')
    // Drop invisible control characters (newlines, tabs, etc.)
    .filter((ch) => ch.charCodeAt(0) >= 32 && ch.charCodeAt(0) !== 127)
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_NAME_LENGTH);

// With the backend hosted publicly, set VITE_SHARE_BASE (e.g. https://api.example.com/s) so shared
// links go through its share page, which gives WhatsApp a proper preview. Unset, links are direct.
const SHARE_BASE = (import.meta.env.VITE_SHARE_BASE || '').replace(/\/+$/, '');

/** The link to send to guests: through the share page when configured, otherwise straight to the invitation. */
export const invitationShareLink = (slug: string, guestName?: string) => {
  const query = guestName?.trim() ? `?to=${encodeURIComponent(guestName.trim())}` : '';
  return SHARE_BASE ? `${SHARE_BASE}/${slug}${query}` : `${window.location.origin}/${slug}${query}`;
};

/** The personal link for one guest. */
export const personalLink = (slug: string, guestName: string) => invitationShareLink(slug, guestName);

export interface GuestEntry {
  id: string;
  name: string;
  /** When the host last copied or sent this guest's link */
  sentAt?: string;
}

/** A WhatsApp message carrying the personal link, ready to send. */
export const whatsappShareUrl = (guestName: string, invitationTitle: string, link: string) => {
  const text = `Namaste ${guestName},\n\nYou are cordially invited to ${invitationTitle}.\n\nOpen your invitation: ${link}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
};
