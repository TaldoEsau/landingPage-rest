/**
 * Design system — Firefly Restaurant identity, captured as typed tokens.
 * Essence: a dim Noe Valley dining room at night. Warm brown-black, the
 * hand-lettered firefly orange from the logo, a soft gold glow, warm-paper
 * cream. Monochrome-warm on purpose — no teal, no generic AI gradient.
 *
 * Single source of truth shared by:
 *   - globals.css  (@theme → Tailwind utilities)
 *   - the Remotion firefly composition (inputProps / defaultProps)
 */
export const palette = {
  ink: "#14100C", // warm near-black (brown undertone)
  surface: "#1E1712", // raised panels
  text: "#F3EBDD", // warm paper
  muted: "#B9A88F", // warm taupe
  accent: "#E8843C", // firefly orange (from the logo)
  accent2: "#F0B267", // soft gold glow
} as const;

export const motion = {
  fps: 30,
  heroDurationInFrames: 300, // 10s seamless loop
} as const;

export type Palette = typeof palette;
