import Image from "next/image";
import { GraduationCap, Quote, Sparkles } from "lucide-react";
import { JourneyCards } from "@/components/page/journey-cards";
import { JourneyTimeline } from "@/components/page/journey-timeline";
import { Reveal } from "@/components/ui/reveal";
import { TechBadge } from "@/components/ui/tech-badge";
import { about } from "@/data/about";
import { socials } from "@/data/socials";
import { timeline } from "@/data/timeline";
import { cn } from "@/lib/utils";

const useTimeline = timeline.length >= 3;

const cardClass =
  "spotlight-card rounded-3xl border border-border bg-surface p-6 md:p-8";

const noteBreak = about.note.indexOf("Bigger");
const noteStart = about.note.slice(0, noteBreak);
const noteAccent = about.note.slice(noteBreak);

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
              "group relative h-full min-h-[360px] overflow-hidden aspect-[4/5] lg:aspect-auto lg:min-h-0",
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
          <div className={cardClass}>
            <p className="text-lg leading-relaxed text-foreground">{about.paragraphs[0]}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              {about.paragraphs[1]}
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
          <div className={cardClass}>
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

        {/* EDUCATION */}
        <Reveal delay={0.24} className="min-w-0 lg:col-span-5">
          <div className={cn(cardClass, "h-full")}>
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <GraduationCap className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">Education</h3>
            </div>

            <div className="mt-6 flex min-w-0 items-start gap-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-border bg-elevated p-2">
                <svg
                  className="size-10 text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <h4 className="text-base font-semibold text-foreground">
                  {about.education.university}
                </h4>
                <p className="mt-1 text-sm font-medium text-accent">
                  {about.education.faculty}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {about.education.detail}
                </p>
              </div>
            </div>

            <span className="mt-6 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent">
              {about.education.badge}
            </span>
          </div>
        </Reveal>

        {/* QUOTE */}
        <Reveal delay={0.32} className="min-w-0 lg:col-span-7">
          <div
            className={cn(cardClass, "relative h-full overflow-hidden border-l-2 border-l-accent")}
          >
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
            <Quote
              className="pointer-events-none absolute right-6 top-6 size-16 text-accent opacity-10"
              aria-hidden="true"
            />
            <blockquote className="relative z-10 text-2xl font-bold leading-tight tracking-tight md:text-3xl">
              {noteStart} <span className="text-accent">{noteAccent}</span>
            </blockquote>
          </div>
        </Reveal>
      </div>

      <div className="mt-20">
        <h3 className="mb-8 text-xl font-semibold tracking-tight md:text-2xl">
          Journey
        </h3>
        {useTimeline ? (
          <JourneyTimeline entries={timeline} />
        ) : (
          <JourneyCards entries={timeline} />
        )}
      </div>
    </section>
  );
};

export default AboutEducation;
