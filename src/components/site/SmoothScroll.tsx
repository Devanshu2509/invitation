import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const lenisOptions = {
  lerp: 0.09,
  wheelMultiplier: 0.9,
  smoothWheel: true,
  // Phones keep their native touch scrolling, which already has momentum and feels right
  syncTouch: false,
  // In-page links (#collection, #how…) glide into place; each section's
  // scroll-margin keeps it clear of the floating nav
  anchors: true,
};

/** Smooth, eased page scrolling for the marketing pages. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  if (prefersReducedMotion) return <>{children}</>;
  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}
