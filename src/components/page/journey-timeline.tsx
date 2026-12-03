"use client";

import { motion } from "motion/react";
import { BookOpen, Code2, Flag, GraduationCap } from "lucide-react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import type { TimelineEntry } from "@/data/timeline";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const kindIcons = {
  education: GraduationCap,
  learning: BookOpen,
  project: Code2,
  milestone: Flag,
} as const;

/** Vertical timeline used when there are at least three real entries. */
export function JourneyTimeline({ entries }: { entries: TimelineEntry[] }) {
  const reduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[1000px]">
      <div
        className="pointer-events-none absolute bottom-0 left-3 top-0 w-px bg-border md:left-1/2 md:-translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-top bg-accent"
          initial={{ scaleY: reduced ? 1 : 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </div>

      <ol className="relative">
        {entries.map((entry, index) => {
          const Icon = kindIcons[entry.kind];
          const onRight = index % 2 === 1;
          return (
            <li
              key={entry.id}
              className={cn(
                "relative mb-10 min-w-0 pl-10 md:w-1/2 md:pl-0",
                onRight ? "md:ml-auto md:pl-12" : "md:pr-12",
              )}
            >
              <motion.span
                aria-hidden="true"
                className={cn(
                  "absolute top-4 z-10 flex size-3 items-center justify-center rounded-full border border-accent bg-background md:size-3.5",
                  onRight ? "left-[6px] md:-left-2" : "left-[6px] md:left-auto md:-right-2",
                )}
                initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <span className="size-1.5 rounded-full bg-accent" />
              </motion.span>

              <div className="min-w-0 rounded-2xl border border-border bg-surface p-5 shadow-sm">
                <div className="flex min-w-0 items-center gap-2">
                  <Icon className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  <h3 className="min-w-0 text-base font-semibold tracking-tight">
                    {entry.title}
                  </h3>
                </div>
                {entry.organization ? (
                  <p className="mt-2 text-sm text-accent">{entry.organization}</p>
                ) : null}
                {entry.period ? (
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {entry.period}
                  </p>
                ) : null}
                {entry.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
