import React, { lazy } from 'react';

// Theme 1: Royal Indian
const RoyalIndian = {
  envelope: lazy(() => import('../theme1/components/Envelope')),
  hero: lazy(() => import('../theme1/components/Hero')),
  intro: lazy(() => import('../theme1/components/RoyalIntro')),
  countdown: lazy(() => import('../theme1/components/Countdown')),
  events: lazy(() => import('../theme1/components/Events')),
  story: lazy(() => import('../theme1/components/StoryAndMedia')),
  music: lazy(() => import('../theme1/components/MusicToggle')),
};

// Theme 2: Modern Minimal
const ModernMinimal = {
  envelope: lazy(() => import('../theme2/components/Envelope')),
  hero: lazy(() => import('../theme2/components/Hero')),
  events: lazy(() => import('../theme2/components/Events')),
  story: lazy(() => import('../theme2/components/StoryAndMedia')),
  gallery: lazy(() => import('../theme2/components/PhotoGallery')),
  rsvp: lazy(() => import('../theme2/components/RSVP')),
  music: lazy(() => import('../theme2/components/MusicToggle')),
  // Fallbacks to Theme 1 for missing blocks
  intro: lazy(() => import('../theme1/components/RoyalIntro')),
  countdown: lazy(() => import('../theme1/components/Countdown')),
};

// Theme 3: Sophisticated Reception
const SophisticatedReception = {
  envelope: lazy(() => import('../theme3/components/Envelope')),
  hero: lazy(() => import('../theme3/components/Hero')),
  story: lazy(() => import('../theme3/components/Story')),
  events: lazy(() => import('../theme3/components/Events')),
  gallery: lazy(() => import('../theme3/components/Gallery')),
  countdown: lazy(() => import('../theme3/components/Countdown')),
  music: lazy(() => import('../theme1/components/MusicToggle')),
};

// Theme 4: Aesthetic Birthday
const AestheticBirthday = {
  envelope: lazy(() => import('../theme4/components/Envelope')),
  hero: lazy(() => import('../theme4/components/Hero')),
  story: lazy(() => import('../theme4/components/Story')),
  events: lazy(() => import('../theme4/components/Events')),
  gallery: lazy(() => import('../theme4/components/Gallery')),
  countdown: lazy(() => import('../theme4/components/Countdown')),
  music: lazy(() => import('../theme1/components/MusicToggle')),
};

// Theme 5: Shahi Darbar
const ShahiDarbar = {
  envelope: lazy(() => import('../theme5/components/Envelope')),
  hero: lazy(() => import('../theme5/components/Hero')),
  intro: lazy(() => import('../theme5/components/Couple')),
  countdown: lazy(() => import('../theme5/components/Countdown')),
  story: lazy(() => import('../theme5/components/Story')),
  events: lazy(() => import('../theme5/components/Events')),
  rsvp: lazy(() => import('../theme5/components/RSVP')),
  music: lazy(() => import('../theme1/components/MusicToggle')),
};

export const BlockRegistry: Record<string, Record<string, React.ComponentType<any>>> = {
  'royal-indian': RoyalIndian,
  'royal-darbar': ShahiDarbar,
  // Regional weddings: the same sections, each with its own skin (theme5/skins.ts)
  'south-mangalam': ShahiDarbar,
  'bengali-bibaho': ShahiDarbar,
  'punjabi-phulkari': ShahiDarbar,
  'modern-minimal': ModernMinimal,
  'sophisticated-reception': SophisticatedReception,
  'aesthetic-birthday': AestheticBirthday,
};
