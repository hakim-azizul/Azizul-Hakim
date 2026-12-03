import { BookOpen, Code2, Flag, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { TimelineEntry } from "@/data/timeline";

const kindIcons = {
  education: GraduationCap,
  learning: BookOpen,
  project: Code2,
  milestone: Flag,
} as const;

/** Compact card list used when there are fewer than three real entries. */
export function JourneyCards({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {entries.map((entry, index) => {
        const Icon = kindIcons[entry.kind];
        return (
          <Reveal key={entry.id} delay={index * 0.08} className="min-w-0">
            <SpotlightCard className="flex h-full min-w-0 items-start gap-3 p-5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {entry.title}
                </h3>
                {entry.organization ? (
                  <p className="mt-1 text-sm text-accent">{entry.organization}</p>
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
            </SpotlightCard>
          </Reveal>
        );
      })}
    </div>
  );
}
