"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Swaps role labels every 2.5s; static and silent for reduced motion. */
export function HeroRoleRotator({ roles }: { roles: readonly string[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || roles.length < 2) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % roles.length),
      2500,
    );
    return () => window.clearInterval(timer);
  }, [reduced, roles.length]);

  if (reduced) {
    return <p className="mt-1 font-mono text-sm text-accent">{roles[0]}</p>;
  }

  return (
    <p className="mt-1 h-5 font-mono text-sm text-accent" aria-live="off">
      <AnimatePresence mode="wait">
        <motion.span
          key={`${index}-${roles[index]}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="inline-block"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}
