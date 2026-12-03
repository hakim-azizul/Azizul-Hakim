import { hero } from "@/data/hero";

/** Shared availability badge styling and text (from the hero data). */
export function AvailabilityBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent">
      <span className="size-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
      {hero.availability}
    </span>
  );
}
