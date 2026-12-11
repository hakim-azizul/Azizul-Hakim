/** Single source of truth for the site-wide interactive mesh background. */

export interface MeshConfig {
  /** Cell size in pixels for the front lattice; allowed range 44–100. */
  spacing: number;
  /** Nearest neighbours connected per front-layer node; allowed 2–4. */
  links: number;
  /** Cursor influence radius in pixels; allowed 100–260. */
  reach: number;
  /** Global multiplier applied to every alpha value; 0–1. */
  intensity: number;
  /** Spacing multiplier used on coarse pointers and below 768px. */
  mobileSpacingScale: number;
}

export const meshConfig: MeshConfig = {
  spacing: 64,
  links: 3,
  reach: 180,
  intensity: 1,
  mobileSpacingScale: 1.35,
};
