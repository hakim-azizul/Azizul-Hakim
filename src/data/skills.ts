/**
 * Skills as a "request path": four stages from first screen to live deployment.
 * `icon` is a stable key resolved to a brand component in the UI.
 * `aliases` are extra project tag spellings that count as this skill.
 */

export type SkillIconKey =
  | "html5"
  | "css3"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "shadcn"
  | "node"
  | "express"
  | "betterauth"
  | "jwt"
  | "zod"
  | "mongodb"
  | "stripe"
  | "cloudinary"
  | "gemini"
  | "git"
  | "github"
  | "vercel";

export interface Skill {
  name: string;
  icon: SkillIconKey;
  aliases?: string[];
}

export interface SkillStage {
  id: "interface" | "server" | "data" | "ship";
  title: string;
  skills: Skill[];
}

export const skillStages: SkillStage[] = [
  {
    id: "interface",
    title: "Interface",
    skills: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind", aliases: ["Tailwind"] },
      { name: "shadcn/ui", icon: "shadcn" },
    ],
  },
  {
    id: "server",
    title: "Server",
    skills: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "Better Auth", icon: "betterauth" },
      { name: "JWT", icon: "jwt" },
      { name: "Zod", icon: "zod" },
    ],
  },
  {
    id: "data",
    title: "Data & Services",
    skills: [
      { name: "MongoDB Atlas", icon: "mongodb", aliases: ["MongoDB"] },
      { name: "Stripe", icon: "stripe" },
      { name: "Cloudinary", icon: "cloudinary" },
      { name: "Gemini API", icon: "gemini" },
    ],
  },
  {
    id: "ship",
    title: "Ship",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
];

/** The hero marquee keeps its original set and order of skills. */
const marqueeNames = new Set([
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Express.js",
  "Better Auth",
  "MongoDB Atlas",
  "Vercel",
]);

export const marqueeSkills: Skill[] = skillStages
  .flatMap((stage) => stage.skills)
  .filter((skill) => marqueeNames.has(skill.name));
