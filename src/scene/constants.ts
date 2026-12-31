export const COLORS = {
  orange: "#ff5a1f",
  black: "#12100f",
  white: "#ffffff",
  grey: "#dedbd5",
  quiet: "#b9b4ab",
  code: "#1d1a18",
} as const;

export type ColorName = keyof typeof COLORS;

/** The size of the drawing on each layer, in pixels. */
export const PICTURE = { width: 1440, height: 900 };

/** The size of each layer, in 3D units. */
export const SLAB = { width: 3.2, height: 2, depth: 0.15, corner: 0.09 };

/** Matches the `desk` breakpoint in globals.css. */
export const PHONE_QUERY = "(max-width: 820px)";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** How far hovering or dragging opens a gap that has already closed. */
export const OPEN_GAP = 0.3;
