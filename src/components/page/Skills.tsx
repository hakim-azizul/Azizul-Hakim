import { SkillPath, type PathStage } from "@/components/page/skill-path";
import { projects } from "@/data/projects";
import { skillStages, type Skill } from "@/data/skills";

/** "Better Auth" and "BetterAuth", or "Express.js" and "expressjs", count as the same tag. */
function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Project titles whose tags include this skill, in projects-data order. */
function projectsUsing(skill: Skill): string[] {
  const names = new Set([skill.name, ...(skill.aliases ?? [])].map(normalize));
  return projects
    .filter((project) => project.tags.some((tag) => names.has(normalize(tag))))
    .map((project) => project.title);
}

const stages: PathStage[] = skillStages.map((stage) => ({
  id: stage.id,
  title: stage.title,
  skills: stage.skills.map((skill) => ({
    name: skill.name,
    icon: skill.icon,
    usedIn: projectsUsing(skill),
  })),
}));

const Skills = () => {
  return (
    <section id="skills" className="page-container py-16 md:py-24">
      <div className="mb-12 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Toolbox
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Technical Skills
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
          The stack I use to take an app from first screen to live deployment.
        </p>
      </div>

      <SkillPath stages={stages} />
    </section>
  );
};

export default Skills;
