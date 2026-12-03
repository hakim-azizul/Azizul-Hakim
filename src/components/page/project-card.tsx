"use client";

import { ExternalLink } from "lucide-react";
import { ProjectImage } from "@/components/page/project-image";
import { GithubIcon } from "@/components/ui/social-icons";
import { TechBadge } from "@/components/ui/tech-badge";
import { useTilt } from "@/lib/hooks/use-tilt";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Bento card: mouse tilt (max 6deg), spotlight and a subtle image zoom. */
export function ProjectCard({ project }: { project: Project }) {
  const tilt = useTilt(6);

  return (
    <article
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className="spotlight-card tilt-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow duration-300 hover:shadow-lg"
    >
      <div
        className="relative w-full min-w-0 overflow-hidden bg-elevated"
        style={{
          aspectRatio: `${project.imageWidth ?? 1200} / ${project.imageHeight ?? 600}`,
        }}
      >
        <ProjectImage
          project={project}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="min-w-0 text-lg font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
            {project.badge}
          </span>
        </div>

        <p className="mt-2 min-w-0 text-sm leading-relaxed text-muted-foreground">
          {project.problem}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <TechBadge key={tag} className="text-[10px]">
              {tag}
            </TechBadge>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-border pt-4">
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "focus-ring inline-flex min-w-0 items-center gap-1.5 rounded-md text-xs font-semibold",
              "text-muted-foreground transition-colors duration-fast hover:text-accent",
            )}
          >
            <GithubIcon className="size-4 shrink-0" />
            GitHub
          </a>
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-w-0 items-center gap-1.5 rounded-md text-xs font-semibold text-muted-foreground transition-colors duration-fast hover:text-accent"
          >
            <ExternalLink className="size-4 shrink-0 text-accent" />
            Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}
