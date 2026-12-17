// src/lib/motion.ts

/**
 * Single source of truth for the reduced-motion check, with a dev override.
 *
 * The site honors `prefers-reduced-motion` on every machine — including this
 * dev machine, where Windows "Animations: off" (Settings → Accessibility →
 * Visual effects) reports `reduce = true` and silently disables ALL GSAP
 * animations, making them impossible to test.
 *
 * Behavior:
 *   - `?motion=force`  → always animate (any environment)
 *   - `?motion=reduce` → force the static fallback (any environment)
 *   - Dev mode        → animates by default, so a dev machine with OS
 *     reduced-motion on (Windows "Animations: off") can still test the site
 *   - Production      → respects the visitor's `prefers-reduced-motion`
 *
 * Flip `FORCE_MOTION` to `true` for a hard on-dev override that ignores even
 * the `?motion=reduce` param.
 */

const FORCE_MOTION = false;

export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  if (FORCE_MOTION) return false;

  const param = new URLSearchParams(window.location.search).get('motion');
  if (param === 'force') return false;
  if (param === 'reduce') return true;

  // Dev: default to full motion so reduced-motion OS settings don't
  // silently disable every animation while developing (use ?motion=reduce
  // to test the static fallback). Production keeps honoring the OS setting.
  if (process.env.NODE_ENV === 'development') return false;

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};
