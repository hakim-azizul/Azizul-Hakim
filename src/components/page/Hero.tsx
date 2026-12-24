import Image from "next/image";
import { ArrowDownRight, Code2, Database, Download } from "lucide-react";
import { CopyEmailButton } from "@/components/page/copy-email-button";
import { HeroRoleRotator } from "@/components/page/hero-role-rotator";
import { HeroTechChips } from "@/components/page/hero-tech-chips";
import { HeroWordReveal } from "@/components/page/hero-word-reveal";
import { MagneticButton } from "@/components/page/magnetic-button";
import { TechMarquee } from "@/components/page/tech-marquee";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { TechBadge } from "@/components/ui/tech-badge";
import { hero } from "@/data/hero";
import { socials } from "@/data/socials";

const stackLine = hero.codeCard.stack.map((item) => `"${item}"`).join(", ");
const learningLine = hero.codeCard.learning.map((item) => `"${item}"`).join(", ");

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden pb-16 pt-32 md:pb-24 md:pt-36"
    >
      <div className="bg-hero-glow pointer-events-none absolute inset-0 -z-20" aria-hidden="true" />

      <div className="page-container grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
        {/* TEXT COLUMN */}
        <div className="min-w-0 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent">
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            {hero.availability}
          </div>

          <p className="mt-7 font-mono text-sm text-accent">{hero.greeting}</p>
          <div className="mt-3">
            <HeroWordReveal firstName={hero.firstName} lastName={hero.lastName} />
          </div>

          <p className="mt-4 text-lg font-semibold text-foreground md:text-xl">
            {hero.role}
          </p>
          <HeroRoleRotator roles={hero.rotatingRoles} />

          <p className="mt-6 max-w-prose text-sm leading-relaxed text-muted-foreground md:text-base">
            {hero.pitch}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <TechBadge accent icon={<Code2 className="size-3.5 text-accent" />}>
              {hero.tags[0]}
            </TechBadge>
            <TechBadge icon={<Database className="size-3.5" />}>
              {hero.tags[1]}
            </TechBadge>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton
              href="#projects"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors duration-fast hover:bg-accent/85"
            >
              View Projects
              <ArrowDownRight className="size-4" />
            </MagneticButton>
            <a
              href={socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              download="public/Resume Of Azizul Hakim_Full-Stack Developer.pdf"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-fast hover:bg-muted"
            >
              Download CV
              <Download className="size-4 text-accent" />
            </a>
          </div>

          <div className="mt-7 flex items-center gap-2">
            <a
              href={socials.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={socials.github.label}
              className="focus-ring flex size-10 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors duration-fast hover:bg-muted"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={socials.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={socials.linkedin.label}
              className="focus-ring flex size-10 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors duration-fast hover:bg-muted"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <CopyEmailButton />
          </div>
        </div>

        {/* VISUAL COLUMN */}
        <div className="relative min-w-0 lg:col-span-5">
          <div
            className="hero-glow-orb pointer-events-none absolute -inset-12 -z-10 rounded-full opacity-60 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto aspect-square w-full max-w-105">
            <div
              className="animate-spin-slow absolute -inset-3 -z-10 rounded-[2.5rem] border-2 border-dashed border-accent/30"
              aria-hidden="true"
            />
            <div className="relative size-full overflow-hidden rounded-[2rem] border border-accent/40 bg-surface shadow-2xl">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                width={400}
                height={400}
                sizes="(max-width: 1024px) 70vw, 420px"
                preload
                className="size-full object-cover"
              />
            </div>

            <HeroTechChips chips={hero.techChips} />

            <div className="absolute -left-16 top-10 hidden w-fit -rotate-6 rounded-xl border border-border bg-surface/90 px-3 py-2 font-mono text-[10px] leading-snug text-muted-foreground shadow-lg backdrop-blur md:block">
              {hero.floating.top.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </div>
            <div className="absolute -right-16 bottom-16 hidden w-fit rotate-6 rounded-xl border border-border bg-surface/90 px-3 py-2 font-mono text-[10px] leading-snug text-muted-foreground shadow-lg backdrop-blur md:block">
              {hero.floating.bottom.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 hidden w-full max-w-105 overflow-hidden rounded-xl border border-border bg-surface/95 p-3 font-mono text-[10px] shadow-xl backdrop-blur md:block">
            <div className="mb-2 flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-destructive/70" />
              <span className="size-2 rounded-full bg-muted-foreground/50" />
              <span className="size-2 rounded-full bg-accent/70" />
            </div>
            <pre className="overflow-hidden whitespace-pre-wrap wrap-break-word leading-relaxed text-muted-foreground">
              <span className="text-accent">const</span> {hero.codeCard.variable} = {"{"}
              {"\n"}
              {"  "}role: <span className="text-foreground">&quot;{hero.codeCard.role}&quot;</span>,
              {"\n"}
              {"  "}stack: [<span className="text-foreground">{stackLine}</span>],{"\n"}
              {"  "}learning: [<span className="text-foreground">{learningLine}</span>],{"\n"}
              {"  "}openTo: <span className="text-foreground">&quot;{hero.codeCard.openTo}&quot;</span>,
              {"\n"}
              {"}"};
            </pre>
          </div>
        </div>
      </div>

      <div className="page-container mt-20">
        <TechMarquee />
      </div>
    </section>
  );
};

export default Hero;
