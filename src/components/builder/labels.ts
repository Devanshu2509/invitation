import {
  Mail, Crown, Users, Hourglass, BookHeart, CalendarDays, Images, MailCheck, Music, LayoutTemplate,
  type LucideIcon,
} from 'lucide-react';

// Friendly names for the props blocks store, so the editor never shows code names
const FIELD_LABELS: Record<string, string> = {
  title: 'Title',
  subtitle: 'Subtitle',
  heading: 'Heading',
  subheading: 'Subheading',
  name: 'Name',
  footer: 'Footer line',
  buttonText: 'Button text',
  backgroundImageUrl: 'Background photo',
  videoUrl: 'Video (YouTube link)',
  storyText: 'Your story',
  familyMessage: 'Message from the family',
  targetDate: 'Countdown date',
  items: 'Ceremonies',
  images: 'Photos',
  venueName: 'Venue',
  time: 'Time',
  date: 'Date',
  mapImage: 'Map image',
  googleMapsUrl: 'Google Maps link',
  envelopeColor: 'Envelope colour',
  iconColor: 'Icon colour',
  label: 'Label',
  deadline: 'Reply-by line',
  dressCode: 'Dress code',
};

/** "backgroundImageUrl" → "Background photo"; unknown keys are split from camelCase. */
export const fieldLabel = (key: string) =>
  FIELD_LABELS[key] ||
  key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').replace(/^./, (c) => c.toUpperCase());

const LONG_TEXT_KEYS = /(story|message|text|description|bio|note|address)/i;
/** Whether a text prop deserves a multi-line box. */
export const isLongText = (key: string, value: string) =>
  (LONG_TEXT_KEYS.test(key) && !/button/i.test(key)) || value.length > 60;

export const isImageKey = (key: string) => /(image|photo|img)/i.test(key) && !/color/i.test(key);
export const isUrlKey = (key: string) => /url$/i.test(key) || /link/i.test(key);
export const isColorKey = (key: string) => /colou?r/i.test(key);

interface SectionMeta {
  label: string;
  hint: string;
  icon: LucideIcon;
}

const SECTION_META: Record<string, SectionMeta> = {
  envelope: { label: 'Envelope', hint: 'What guests see before opening', icon: Mail },
  hero: { label: 'Cover', hint: 'The first page after the envelope', icon: Crown },
  intro: { label: 'Couple', hint: 'Names, photos and families', icon: Users },
  countdown: { label: 'Countdown', hint: 'Ticks down to the big day', icon: Hourglass },
  story: { label: 'Story & video', hint: 'Your journey together', icon: BookHeart },
  events: { label: 'Ceremonies', hint: 'Schedule, venues and maps', icon: CalendarDays },
  gallery: { label: 'Photo gallery', hint: 'Your favourite pictures', icon: Images },
  rsvp: { label: 'RSVP', hint: 'Let guests reply', icon: MailCheck },
  music: { label: 'Music button', hint: 'Lets guests pause the song', icon: Music },
};

export const sectionMeta = (type: string): SectionMeta =>
  SECTION_META[type] || { label: fieldLabel(type), hint: '', icon: LayoutTemplate };

const COLOR_LABELS: Record<string, string> = {
  primary: 'Primary',
  secondary: 'Secondary',
  background: 'Background',
  textPrimary: 'Main text',
  textSecondary: 'Soft text',
  accent: 'Accent',
};
export const colorLabel = (key: string) => COLOR_LABELS[key] || fieldLabel(key);
