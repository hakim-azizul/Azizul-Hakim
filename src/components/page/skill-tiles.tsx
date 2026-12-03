"use client";

import { motion } from "motion/react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import type { Skill } from "@/data/skills";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Accessible list of skill tiles with a small opacity/transform stagger. */
export function SkillTiles({
  skills,
  label,
  className,
}: {
  skills: Skill[];
  label: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <ul
      aria-label={label}
      className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4", className)}
    >
      {skills.map((skill, index) => (
        <motion.li
          key={skill.name}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, delay: index * 0.05, ease: EASE }}
          className="min-w-0"
        >
          <div className="group/tile flex min-w-0 items-center gap-2 rounded-xl border border-border bg-elevated p-3 hover:border-accent">
            <span className="shrink-0 text-muted-foreground transition-transform duration-fast group-hover/tile:-translate-y-0.5 group-hover/tile:scale-105 group-hover/tile:text-accent">
              <BrandIcon name={skill.icon} className="size-5" />
            </span>
            <span className="min-w-0 truncate font-mono text-xs text-foreground">
              {skill.name}
            </span>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
