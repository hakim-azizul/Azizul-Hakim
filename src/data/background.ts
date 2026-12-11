/** Single source of truth for the site-wide interactive circuit background. */

export type CircuitSkin = "dev" | "circuit";

export interface CircuitConfig {
  /** Node style: "dev" (software nodes) or "circuit" (IC chips). */
  skin: CircuitSkin;
  /** Grid cell size in pixels; allowed range 28–64. */
  cell: number;
  /** Event-rate multiplier; allowed range 0.5–2.5. */
  activity: number;
  /** Cursor reveal radius in pixels; allowed range 100–260. */
  reach: number;
  /** Global multiplier applied to every alpha; 0–1. */
  intensity: number;
  /** Cell-size multiplier on coarse pointers and below 768px. */
  mobileCellScale: number;
  /** Whether arriving dev pulses spawn floating status labels. */
  showPacketLabels: boolean;
  /** Labels used by dev-skin nodes. */
  devLabels: string[];
  /** Floating status strings spawned by arriving dev pulses. */
  statusLabels: string[];
}

export const circuitConfig: CircuitConfig = {
  skin: "dev",
  cell: 40,
  activity: 1,
  reach: 200,
  intensity: 1,
  mobileCellScale: 1.3,
  showPacketLabels: true,
  devLabels: ["API", "DB", "AUTH", "JWT", "CACHE", "CDN", "QUEUE", "WEBHOOK"],
  statusLabels: ["200 OK", "201", "304", "auth ok", "cache hit", "ack"],
};
