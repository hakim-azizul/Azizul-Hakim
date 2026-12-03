"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Masked, word-by-word entry reveal for the hero name. */
export function HeroWordReveal({
  firstName,
  lastName,
}: {
  firstName: string;
  lastName: string;
}) {
  const reduced = useReducedMotion();

  return (
    <h1 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.95] tracking-[-0.05em]">
      <span className="inline-block overflow-hidden align-bottom">
        <motion.span
          className="inline-block text-foreground"
          initial={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
        >
          {firstName}
        </motion.span>
      </span>{" "}
      <span className="inline-block overflow-hidden align-bottom">
        <motion.span
          className="inline-block text-accent"
          initial={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.17, ease: EASE }}
        >
          {lastName}
        </motion.span>
      </span>
    </h1>
  );
}
