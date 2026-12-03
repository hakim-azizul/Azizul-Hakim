import Image from "next/image";
import { GraduationCap, Sparkles } from "lucide-react";
import { JourneyCards } from "@/components/page/journey-cards";
import { JourneyTimeline } from "@/components/page/journey-timeline";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechBadge } from "@/components/ui/tech-badge";
import { about } from "@/data/about";
import { timeline } from "@/data/timeline";

const useTimeline = timeline.length >= 3;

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

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: PHOTO + EDUCATION */}
        <div className="min-w-0 lg:col-span-5">
          <Reveal>
            <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-3xl border border-accent/30 bg-surface shadow-xl">
              <Image
                src={about.image}
                alt={about.imageAlt}
                width={400}
                height={400}
                sizes="(max-width: 1024px) 70vw, 360px"
                loading="lazy"
                className="size-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-6">
            <SpotlightCard className="h-full min-w-0 p-6 md:p-8">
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
            </SpotlightCard>
          </Reveal>
        </div>

        {/* RIGHT: BIO + FOCUS + LANGUAGES + NOTE */}
        <div className="min-w-0 lg:col-span-7">
          <Reveal>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                <Sparkles className="size-4 text-accent" aria-hidden="true" />
                What I&apos;m focused on
              </h3>
              <ul className="mt-4 grid gap-3">
                {about.focus.map((point) => (
                  <li key={point} className="flex min-w-0 items-start gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span className="min-w-0 text-sm leading-relaxed text-muted-foreground">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="mt-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Languages</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {about.languages.map((language) => (
                  <TechBadge key={language} accent>
                    {language}
                  </TechBadge>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.24} className="mt-8">
            <blockquote className="border-l-2 border-accent bg-surface p-5 font-mono text-sm font-semibold tracking-tight text-foreground">
              {about.note}
            </blockquote>
          </Reveal>
        </div>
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
