import Image from "next/image";
import { GraduationCap, Laptop, Sparkles, University } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { TechBadge } from "@/components/ui/tech-badge";
import { about, type EducationEntry } from "@/data/about";
import { projects } from "@/data/projects";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

const cardClass =
  "spotlight-card rounded-3xl border border-border bg-surface p-6 md:p-8";

const entryIcons = {
  university: University,
  bootcamp: Laptop,
} as const satisfies Record<EducationEntry["icon"], unknown>;

/** Live-demo URLs for the project names that the bio links, taken from the projects data. */
const linkedTitles = new Set<string>(about.linkedProjects);
const liveLinks = new Map(
  projects
    .filter((project) => linkedTitles.has(project.title))
    .map((project) => [project.title, project.liveLink] as const),
);
const linkPattern = liveLinks.size
  ? new RegExp(`(${[...liveLinks.keys()].join("|")})`)
  : null;

function withProjectLinks(text: string): ReactNode {
  if (!linkPattern) return text;
  return text.split(linkPattern).map((part, index) => {
    const href = liveLinks.get(part);
    if (!href) return part;
    return (
      <a
        key={index}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring rounded-sm font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-fast hover:decoration-accent"
      >
        {part}
      </a>
    );
  });
}

/** One education/training entry: icon, title, green subtitle, one line, pill. */
function EducationItem({ entry }: { entry: EducationEntry }) {
  const Icon = entryIcons[entry.icon];
  return (
    <div className="flex min-w-0 items-start gap-4">
      <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-border bg-elevated p-2">
        <Icon className="size-10 text-accent" strokeWidth={1.2} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h4 className="text-base font-semibold text-foreground">{entry.title}</h4>
        <p className="mt-1 text-sm font-medium text-accent">{entry.subtitle}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{entry.text}</p>
        <span className="mt-3 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent">
          {entry.pill}
        </span>
      </div>
    </div>
  );
}

const AboutEducation = () => {
  return (
    <section id="about" className="page-container py-16 md:py-24">
      <div className="mb-12 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          About &amp; Education
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          A little about me
        </h2>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-6">
        {/* PHOTO */}
        <Reveal className="min-w-0 lg:col-span-5 lg:row-span-2">
          <div
            className={cn(
              cardClass,
              "group relative h-full min-h-90 overflow-hidden aspect-4/5 lg:aspect-auto lg:min-h-0",
            )}
          >
            <div
              className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-accent-glow/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative size-full overflow-hidden rounded-2xl ring-1 ring-accent/30">
              <Image
                src={about.image}
                alt={about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute bottom-5 left-5 z-10 rounded-2xl border border-border/60 bg-background/60 px-4 py-3 backdrop-blur-md">
              <p className="text-sm font-semibold text-foreground">{socials.name}</p>
              <p className="font-mono text-[11px] text-muted-foreground">{socials.role}</p>
            </div>
          </div>
        </Reveal>

        {/* BIO */}
        <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
          <div className={cn(cardClass, "h-full")}>
            <p className="text-lg leading-relaxed text-foreground">{about.paragraphs[0]}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              {withProjectLinks(about.paragraphs[1])}
            </p>
            <div className="mt-6 border-t border-border pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Languages
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {about.languages.map((language) => (
                  <TechBadge key={language} accent>
                    {language}
                  </TechBadge>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* FOCUS */}
        <Reveal delay={0.16} className="min-w-0 lg:col-span-7">
          <div className={cn(cardClass, "h-full")}>
            <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              <Sparkles className="size-4 text-accent" aria-hidden="true" />
              What I&apos;m focused on
            </h3>
            <ul className="mt-5 divide-y divide-border">
              {about.focus.map((point, index) => (
                <li
                  key={point}
                  className="group/row flex min-w-0 items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <span className="shrink-0 font-mono text-xs font-bold text-accent transition-transform duration-fast group-hover/row:translate-x-0.5 group-hover/row:text-accent-glow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 text-sm leading-relaxed text-muted-foreground">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* EDUCATION & TRAINING */}
        <Reveal delay={0.24} className="min-w-0 lg:col-span-12">
          <div className={cardClass}>
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <GraduationCap className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">Education &amp; Training</h3>
            </div>

            <ul className="mt-6 grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              {about.educationAndTraining.map((entry) => (
                <li
                  key={entry.title}
                  className="min-w-0 py-6 first:pt-0 last:pb-0 md:py-0 md:first:pr-8 md:last:pl-8"
                >
                  <EducationItem entry={entry} />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutEducation;
