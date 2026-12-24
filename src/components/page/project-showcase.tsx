import { ArrowUpRight, ChartColumn, ExternalLink, KeyRound, PackageCheck, Sparkles } from "lucide-react";
import { ProjectImage } from "@/components/page/project-image";
import { GithubIcon } from "@/components/ui/social-icons";
import { TechBadge } from "@/components/ui/tech-badge";
import type { Project } from "@/data/projects";

/** Matched by position to the showcase project's `features` (AI, stock, dashboards, login). */
const highlightIcons = [Sparkles, PackageCheck, ChartColumn, KeyRound];

/** Flagship feature: browser-frame mockup with facts from the project data. */
export function ProjectShowcase({ project }: { project: Project }) {
  const domain = new URL(project.liveLink).hostname;

  return (
    <div className="showcase-gradient rounded-3xl p-px">
      <div className="relative z-10 grid min-w-0 overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-2">
        <div className="min-w-0 p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              Featured
            </span>
            <span className="font-mono text-xs text-muted-foreground">{project.category}</span>
          </div>

          {project.labelChips?.length ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.labelChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-border bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  {chip}
                </span>
              ))}
            </div>
          ) : null}

          <h3 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-foreground md:text-base">
            {project.description}
          </p>

          {project.features?.length ? (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature, index) => {
                const Icon = highlightIcons[index % highlightIcons.length];
                return (
                  <li
                    key={feature}
                    className="flex min-w-0 items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span className="min-w-0">{feature}</span>
                  </li>
                );
              })}
            </ul>
          ) : null}

          <div className="mt-7 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechBadge key={tag} accent>
                {tag}
              </TechBadge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors duration-fast hover:bg-accent/85"
            >
              Live Demo
              <ExternalLink className="size-4" />
            </a>
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-fast hover:bg-muted"
            >
              <GithubIcon className="size-4" />
              GitHub
              <ArrowUpRight className="size-3.5 text-accent" />
            </a>
          </div>

          {project.note ? (
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{project.note}</p>
          ) : null}
        </div>

        <div className="min-w-0 p-4 md:p-8">
          <div className="overflow-hidden rounded-xl border border-border bg-elevated">
            <div className="flex items-center gap-1.5 border-b border-border px-3 py-2" aria-hidden="true">
              <span className="size-2 rounded-full bg-destructive/70" />
              <span className="size-2 rounded-full bg-muted-foreground/50" />
              <span className="size-2 rounded-full bg-accent/70" />
              <span className="ml-3 min-w-0 truncate font-mono text-[10px] text-muted-foreground">
                {domain}
              </span>
            </div>
            <div
              className="relative w-full min-w-0"
              style={{
                aspectRatio: `${project.imageWidth ?? 1868} / ${project.imageHeight ?? 903}`,
              }}
            >
              <ProjectImage
                project={project}
                sizes="(max-width: 1024px) 100vw, 560px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
