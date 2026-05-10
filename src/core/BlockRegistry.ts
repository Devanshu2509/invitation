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

export const BlockRegistry: Record<string, Record<string, React.ComponentType<any>>> = {
  'royal-indian': RoyalIndian,
  'modern-minimal': ModernMinimal,
};
