/** Hero copy and code-card facts. All values come from existing real content. */

export interface HeroChip {
  name: string;
  icon: "nextjs" | "react" | "typescript" | "mongodb";
}

export const hero = {
  greeting: "</> Hello, I'm",
  firstName: "AZIZUL",
  lastName: "HAKIM",
  role: "Full-Stack Web Developer",
  rotatingRoles: ["Full-Stack Developer", "React & Next.js", "MongoDB"],
  pitch:
    "I'm a passionate developer focused on building modern, responsive, and user-friendly web applications. I work with React, Next.js, TypeScript and MongoDB to turn ideas into real solutions.",
  availability: "Open to new opportunities",
  tags: ["Web Development", "Back-End Development"],
  floating: {
    top: ["Turning", "ideas into", "web apps"],
    bottom: ["Build", "Learn .", "Grow."],
  },
  image: "/hero_profile.png",
  imageAlt: "Portrait of Azizul Hakim",
  techChips: [
    { name: "Next.js", icon: "nextjs" },
    { name: "React", icon: "react" },
    { name: "TypeScript", icon: "typescript" },
    { name: "MongoDB", icon: "mongodb" },
  ] satisfies HeroChip[],
  codeCard: {
    variable: "azizul",
    role: "Full-Stack Web Developer",
    stack: ["React", "Next.js", "MongoDB", "Node.js"],
    learning: ["PostgreSQL", "CI/CD", "Python", "FastAPI"],
    openTo: "opportunities",
  },
} as const;
