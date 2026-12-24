/** About / Education content, separated from presentation. */

export interface EducationEntry {
  icon: "university" | "bootcamp";
  title: string;
  subtitle: string;
  text: string;
  pill: string;
}

export const about = {
  image: "/about_profile.png",
  imageAlt: "Portrait of Azizul Hakim",
  paragraphs: [
    "I'm a full-stack web developer who builds complete products, from the first screen to the deployed API. I work with Next.js, TypeScript, Express.js and MongoDB.",
    "My latest project, Bechedaw, is a second-hand marketplace with Stripe checkout, dashboards for three roles and an AI assistant that answers with real listings. I also built MentorLagbe, a tuition marketplace with paid Pro subscriptions. Studying law alongside code has taught me to read requirements closely and look for edge cases.",
  ],
  /** Project titles in the paragraphs that link to the project's live demo (from projects data). */
  linkedProjects: ["Bechedaw", "MentorLagbe"],
  focus: [
    "Full-stack apps with Next.js, Express.js, TypeScript and MongoDB",
    "Secure logins, payments and role-based dashboards",
    "AI features that work from real data",
  ],
  educationAndTraining: [
    {
      icon: "university",
      title: "Al-Azhar University, Egypt",
      subtitle: "Faculty of Sharia and Law",
      text: "Undergraduate studies, taught in Arabic.",
      pill: "Current",
    },
    {
      icon: "bootcamp",
      title: "AI-Based Full-Stack Web Development Bootcamp",
      subtitle: "Full-stack training",
      text: "Project-based work with Next.js, Express.js, TypeScript and MongoDB.",
      pill: "Jun 2026 – Jan 2027",
    },
  ] satisfies EducationEntry[],
  languages: ["Arabic", "English", "Bangla", "Urdu", "Hindi"],
} as const;
