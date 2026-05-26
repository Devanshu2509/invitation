import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useBuilderStore } from '../store/useBuilderStore';

gsap.registerPlugin(ScrollTrigger);

/**
 * useBuilderSafeGSAP — A drop-in replacement for useGSAP that is
 * builder-mode aware.
 *
 * PROBLEM:
 *   GSAP ScrollTrigger animations set elements to opacity:0 on init,
 *   then reveal them when they scroll into view. But in builder mode
 *   the scroll container is a nested div, not the window, so
 *   ScrollTrigger can never detect visibility → content stays hidden.
 *
 * SOLUTION:
 *   In builder mode, we skip scroll-triggered animations entirely and
 *   only run entrance animations (timelines, tweens without scrollTrigger).
 *   In live mode, everything runs normally.
 *
 * USAGE (theme components):
 *   Replace:
 *     useGSAP(() => { ... }, { scope: ref });
 *   With:
 *     useBuilderSafeGSAP(
 *       (mode) => {
 *         // entrance animations (always run)
 *       },
 *       (mode) => {
 *         // scroll-triggered animations (only run in live mode)
 *       },
 *       { scope: ref }
 *     );
 */
export function useBuilderSafeGSAP(
  /** Entrance animations — always run (intro timeline, hero reveal, etc.) */
  entranceAnimations?: (mode: 'builder' | 'live') => void,
  /** Scroll-triggered animations — ONLY run in 'live' mode */
  scrollAnimations?: (mode: 'builder' | 'live') => void,
  /** useGSAP options like { scope: ref } */
  options?: Parameters<typeof useGSAP>[1]
) {
  const mode = useBuilderStore((s) => s.mode);

  useGSAP(() => {
    // Always run entrance animations
    if (entranceAnimations) {
      entranceAnimations(mode);
    }

    // Only run scroll-triggered animations in live mode
    if (mode === 'live' && scrollAnimations) {
      scrollAnimations(mode);
    }
  }, { ...options, dependencies: [mode] });
}
