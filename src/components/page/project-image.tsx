import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

function initials(title: string): string {
  return title
    .replace(/[^A-Za-z ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Real local screenshot, or a deliberate gradient placeholder when absent. */
export function ProjectImage({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  if (!project.image) {
    return (
      <div
        role="img"
        aria-label={`${project.title} screenshot placeholder`}
        className={cn(
          "bg-linear-135 flex size-full items-center justify-center from-accent/20 via-elevated to-accent-glow/15",
          className,
        )}
      >
        <span className="font-mono text-3xl font-bold tracking-tight text-accent">
          {initials(project.title)}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={`${project.title} project screenshot`}
      width={project.imageWidth ?? 1200}
      height={project.imageHeight ?? 600}
      sizes={sizes}
      className={cn("size-full object-cover object-top", className)}
    />
  );
}
