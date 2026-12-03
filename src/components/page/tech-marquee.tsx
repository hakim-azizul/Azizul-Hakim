import { BrandIcon } from "@/components/ui/brand-icon";
import { skillCategories, type Skill } from "@/data/skills";

const items: Skill[] = skillCategories.flatMap((category) => category.skills);

function MarqueeTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-3 pr-3"
    >
      {items.map((skill) => (
        <li
          key={`${skill.name}-${duplicate ? "copy" : "main"}`}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-2 font-mono text-xs text-muted-foreground"
        >
          <BrandIcon name={skill.icon} className="size-4 text-accent" />
          {skill.name}
        </li>
      ))}
    </ul>
  );
}

/** CSS-only infinite marquee; JS is not needed for hover/focus pause. */
export function TechMarquee() {
  return (
    <div className="marquee-viewport relative w-full overflow-hidden py-1">
      <div className="marquee-track flex w-max">
        <MarqueeTrack />
        <MarqueeTrack duplicate />
      </div>
    </div>
  );
}
