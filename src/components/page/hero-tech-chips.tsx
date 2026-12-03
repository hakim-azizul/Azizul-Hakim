"use client";

import { motion } from "motion/react";
import type { HeroChip } from "@/data/hero";
import { BrandIcon } from "@/components/ui/brand-icon";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

const POSITIONS = [
  "-left-3 top-5",
  "-right-3 top-1/4",
  "-left-4 bottom-10",
  "-right-3 bottom-5",
];
const TIMINGS = [
  { duration: 5, delay: 0 },
  { duration: 6, delay: 0.4 },
  { duration: 5.5, delay: 0.8 },
  { duration: 6.5, delay: 0.2 },
];

/** Floating technology chips around the portrait; transform-only animation. */
export function HeroTechChips({ chips }: { chips: readonly HeroChip[] }) {
  const reduced = useReducedMotion();

  return (
    <>
      {chips.map((chip, index) => {
        const timing = TIMINGS[index % TIMINGS.length];
        return (
          <motion.div
            key={chip.name}
            className={`absolute z-20 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3 py-1.5 font-mono text-xs text-foreground shadow-lg backdrop-blur ${POSITIONS[index % POSITIONS.length]}`}
            animate={reduced ? undefined : { y: [0, -8, 0] }}
            transition={
              reduced
                ? undefined
                : {
                    duration: timing.duration,
                    delay: timing.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            <BrandIcon name={chip.icon} className="size-3.5 text-accent" />
            {chip.name}
          </motion.div>
        );
      })}
    </>
  );
}
