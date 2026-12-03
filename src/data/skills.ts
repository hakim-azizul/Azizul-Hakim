/**
 * Skill categories. `icon` is a stable key resolved to a brand component in the UI.
 */

export type SkillIconKey =
  | "html5"
  | "css3"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "express"
  | "betterauth"
  | "mongodb"
  | "vercel"
  | "node"
  | "git";

export interface Skill {
  name: string;
  icon: SkillIconKey;
}

export interface SkillCategory {
  title: string;
  icon: "frontend" | "backend" | "database" | "learning";
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: "frontend",
    skills: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend & Authentication",
    icon: "backend",
    skills: [
      { name: "Express.js", icon: "express" },
      { name: "Better Auth", icon: "betterauth" },
    ],
  },
  {
    title: "Database & Deployment",
    icon: "database",
    skills: [
      { name: "MongoDB Atlas", icon: "mongodb" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
];

export const currentlyLearning: Skill[] = [
  { name: "Node.js", icon: "node" },
  { name: "Express.js", icon: "express" },
];

/** Keys that have no verified brand icon fall back to a lucide UI icon. */
export const fallbackIconKeys: SkillIconKey[] = ["css3", "betterauth"];
