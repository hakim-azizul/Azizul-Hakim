"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProjectCard } from "@/components/page/project-card";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Full-Stack", "Frontend"] as const;
type Filter = (typeof FILTERS)[number];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Category tabs with a sliding active pill and animated card layout. */
export function ProjectFilters({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div>
      <div role="tablist" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((option) => {
          const active = filter === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(option)}
              className="focus-ring relative rounded-full border border-border px-4 py-2 text-sm font-medium"
            >
              {active ? (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ duration: 0.35, ease: EASE }}
                  className="absolute inset-0 rounded-full bg-accent/10"
                />
              ) : null}
              <span className={cn("relative", active ? "text-accent" : "text-muted-foreground")}>
                {option}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE, delay: index * 0.04 }}
              className={cn(
                "min-w-0",
                project.size === "wide" && "lg:col-span-2",
              )}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
