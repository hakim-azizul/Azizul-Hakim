import { ArrowRight } from "lucide-react";
import { ProjectFilters } from "@/components/page/project-filters";
import { ProjectShowcase } from "@/components/page/project-showcase";
import { gridProjects, showcaseProject } from "@/data/projects";
import { socials } from "@/data/socials";

const Projects = () => {
  return (
    <section id="projects" className="page-container py-16 md:py-24">
      <div className="mb-12 grid min-w-0 gap-4 md:grid-cols-2 md:items-end">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Creative Projects
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Things I&apos;ve built
          </h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground md:text-base">
            Some of the projects I&apos;ve built to practice and improve my skills.
          </p>
        </div>
        <a
          href={socials.repositories}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex min-w-0 items-center gap-1.5 rounded-md text-sm font-semibold text-foreground transition-colors duration-fast hover:text-accent md:justify-self-end"
        >
          View All Projects <ArrowRight className="size-4 text-accent" />
        </a>
      </div>

      {showcaseProject ? <ProjectShowcase project={showcaseProject} /> : null}

      <div className="mt-20">
        <h3 className="mb-6 text-xl font-semibold tracking-tight md:text-2xl">
          More projects
        </h3>
        <ProjectFilters projects={gridProjects} />
      </div>
    </section>
  );
};

export default Projects;
