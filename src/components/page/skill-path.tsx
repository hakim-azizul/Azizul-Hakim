"use client";

import { useInView } from "motion/react";
import { useId, useRef, useState, type CSSProperties } from "react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { SkillIconKey, SkillStage } from "@/data/skills";
import { cn } from "@/lib/utils";

export interface PathSkill {
  name: string;
  icon: SkillIconKey;
  /** Project titles that use this skill; empty means nothing extra is shown. */
  usedIn: string[];
}

export interface PathStage {
  id: SkillStage["id"];
  title: string;
  skills: PathSkill[];
}

const chipBase =
  "inline-flex min-h-9 items-center gap-2 rounded-lg border px-2.5 font-mono text-xs text-foreground transition-colors duration-fast";

function StageCard({ stage }: { stage: PathStage }) {
  const [active, setActive] = useState<string | null>(null);
  const baseId = useId();
  const headingId = `${baseId}-title`;
  const activeSkill = stage.skills.find((skill) => skill.name === active);
  const hasUsage = stage.skills.some((skill) => skill.usedIn.length > 0);
  const clear = (name: string) => setActive((current) => (current === name ? null : current));

  return (
    <SpotlightCard
      role="group"
      aria-labelledby={headingId}
      className="flex h-full min-w-0 flex-col p-5 md:p-6"
    >
      <h3 id={headingId} className="text-lg font-semibold tracking-tight">
        {stage.title}
      </h3>

      <ul className="mt-4 flex min-w-0 flex-wrap gap-2">
        {stage.skills.map((skill, index) => {
          const isActive = active === skill.name;
          const icon = (
            <BrandIcon
              name={skill.icon}
              className={cn(
                "size-4 shrink-0 transition-colors duration-fast",
                isActive ? "text-accent" : "text-muted-foreground group-hover/skill:text-accent",
              )}
            />
          );

          if (skill.usedIn.length === 0) {
            return (
              <li key={skill.name} className="min-w-0">
                <span className={cn(chipBase, "group/skill border-border bg-elevated hover:border-accent")}>
                  {icon}
                  {skill.name}
                </span>
              </li>
            );
          }

          const descriptionId = `${baseId}-used-${index}`;
          return (
            <li key={skill.name} className="min-w-0">
              <button
                type="button"
                aria-describedby={descriptionId}
                onMouseEnter={() => setActive(skill.name)}
                onMouseLeave={() => clear(skill.name)}
                onFocus={() => setActive(skill.name)}
                onBlur={() => clear(skill.name)}
                onClick={() => setActive(skill.name)}
                className={cn(
                  chipBase,
                  "group/skill focus-ring cursor-pointer",
                  isActive
                    ? "border-accent bg-accent/10"
                    : "border-border bg-elevated hover:border-accent",
                )}
              >
                {icon}
                {skill.name}
              </button>
              <span id={descriptionId} className="sr-only">
                Used in: {skill.usedIn.join(", ")}
              </span>
            </li>
          );
        })}
      </ul>

      {hasUsage ? (
        // Visual mirror of the focused skill's description; screen readers get it via aria-describedby.
        <p
          aria-hidden="true"
          className="mt-auto min-h-[calc(2lh+0.75rem+1px)] border-t border-border pt-3 text-xs leading-relaxed lg:min-h-[calc(3lh+0.75rem+1px)]"
        >
          {activeSkill ? (
            <>
              <span className="font-mono text-accent">Used in:</span>{" "}
              <span className="text-foreground">{activeSkill.usedIn.join(", ")}</span>
            </>
          ) : (
            <span className="text-muted-foreground">Hover or tap a skill to see where I used it.</span>
          )}
        </p>
      ) : null}
    </SpotlightCard>
  );
}

/**
 * Four connected stages. Each pad links to the next with a circuit trace; while the
 * path is in view a pulse runs along the segments in turn (CSS, see globals.css).
 * Below lg the pads stack on the left with a vertical trace.
 */
export function SkillPath({ stages }: { stages: PathStage[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { amount: 0.25 });

  return (
    <ol
      ref={ref}
      data-active={inView}
      aria-label="Request path, from interface to deployment"
      className="skill-path relative grid gap-6 lg:grid-cols-4 lg:gap-5"
    >
      {stages.map((stage, index) => (
        <li
          key={stage.id}
          className="relative grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-x-4 lg:grid-cols-1 lg:grid-rows-[auto_1fr] lg:gap-y-4"
        >
          <span
            aria-hidden="true"
            className="relative z-10 flex size-8 items-center justify-center rounded-md border border-accent/40 bg-surface font-mono text-[11px] font-medium text-accent"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Stub from the pad to its card. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-8 top-4 h-px w-4 bg-accent/30 lg:left-4 lg:top-8 lg:h-4 lg:w-px"
          />

          {/* Trace from this pad to the next one (mobile: down, lg: right). */}
          {index < stages.length - 1 ? (
            <span
              aria-hidden="true"
              className="trace-segment pointer-events-none absolute -bottom-6 left-4 top-8 w-px bg-accent/30 lg:-right-5 lg:bottom-auto lg:left-8 lg:top-4 lg:h-px lg:w-auto"
            >
              <span className="trace-pulse" style={{ "--step": index } as CSSProperties} />
            </span>
          ) : null}

          <Reveal delay={index * 0.08} className="h-full min-w-0">
            <StageCard stage={stage} />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
