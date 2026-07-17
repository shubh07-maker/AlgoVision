/** localStorage keys used across the app. Centralized to avoid typos/collisions. */
export const STORAGE_KEYS = {
  theme: "algovision-theme",
} as const;

/** Tailwind's default breakpoints, mirrored here for use in JS (e.g. matchMedia). */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

/** Shared Framer Motion timing/easing so animations feel consistent app-wide. */
export const MOTION = {
  fast: 0.15,
  base: 0.25,
  slow: 0.4,
  easeOut: [0.16, 1, 0.3, 1] as const,
} as const;
