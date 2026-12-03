import { BookOpen, Database, Monitor, Server } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SkillTiles } from "@/components/page/skill-tiles";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import {
  currentlyLearning,
  learningStatus,
  skillCategories,
  type Skill,
  type SkillCategory,
} from "@/data/skills";
import { cn } from "@/lib/utils";

const categoryIcons = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  learning: BookOpen,
} as const;

function SkillCard({
  category,
  skills,
  span,
  status,
  index,
  tileClassName,
}: {
  category: SkillCategory;
  skills: Skill[];
  span: string;
  status?: string;
  index: number;
  tileClassName?: string;
}) {
  const Icon = categoryIcons[category.icon];
  const headingId = `skills-${category.icon}`;

  return (
    <Reveal delay={index * 0.08} className={cn("min-w-0", span)}>
      <SpotlightCard
        aria-labelledby={headingId}
        className="flex h-full min-w-0 flex-col p-6 md:p-8"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <h3 id={headingId} className="min-w-0 flex-1 text-lg font-semibold tracking-tight">
            {category.title}
          </h3>
          <span className="shrink-0 rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            {skills.length}
          </span>
        </div>

        {status ? (
          <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-accent">
            <span className="size-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            {status}
          </p>
        ) : null}

        <div className="mt-6 min-w-0">
          <SkillTiles skills={skills} label={category.title} className={tileClassName} />
        </div>
      </SpotlightCard>
    </Reveal>
  );
}

const Skills = () => {
  const [frontend, backend, database] = skillCategories;
  const learning: SkillCategory = {
    title: "Currently Learning",
    icon: "learning",
    skills: currentlyLearning,
  };

  return (
    <section id="skills" className="page-container py-16 md:py-24">
      <div className="mb-12 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Technical Skills
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Technical Skills
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
          Technologies I work with and am continuously improving.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
        <SkillCard
          category={frontend}
          skills={frontend.skills}
          span="md:col-span-2 lg:col-span-4"
          index={0}
        />
        <SkillCard
          category={learning}
          skills={currentlyLearning}
          span="md:col-span-2 lg:col-span-2"
          status={learningStatus}
          index={1}
          tileClassName="sm:grid-cols-2 lg:grid-cols-2"
        />
        <SkillCard
          category={backend}
          skills={backend.skills}
          span="lg:col-span-3"
          index={2}
          tileClassName="sm:grid-cols-2 lg:grid-cols-2"
        />
        <SkillCard
          category={database}
          skills={database.skills}
          span="lg:col-span-3"
          index={3}
          tileClassName="sm:grid-cols-2 lg:grid-cols-2"
        />
      </div>
    </section>
  );
};

export default Skills;
