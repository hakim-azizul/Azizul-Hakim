/** About / Education content, separated from presentation. */

export const about = {
  image: "/about_profile.png",
  imageAlt: "Portrait of Azizul Hakim",
  paragraphs: [
    "I'm a full-stack web developer who builds complete products, from the first screen to the deployed API. I work with Next.js, TypeScript, Express.js and MongoDB.",
    "My latest project, Bechedaw, is a second-hand marketplace with Stripe checkout, dashboards for three roles and an AI assistant that answers with real listings. I also built MentorLagbe, a tuition marketplace with paid Pro subscriptions. Studying law alongside code has taught me to read requirements closely and look for edge cases.",
  ],
  /** Project titles in the paragraphs that link to the project's live demo (from projects data). */
  linkedProjects: ["Bechedaw", "MentorLagbe"],
  education: {
    university: "Al-Azhar University, Egypt",
    faculty: "Faculty of Sharia and Law",
    detail: "Undergraduate studies, taught in Arabic.",
    badge: "Undergraduate",
  },
  focus: [
    "Full-stack apps with Next.js, Express.js, TypeScript and MongoDB",
    "Secure logins, payments and role-based dashboards",
    "AI features that work from real data",
  ],
  openToWork: {
    status: "Open to work",
    heading: "Let's build something useful",
    text: "I'm looking for a full-stack or back-end role where I can ship real features and learn from a strong team. Based in Egypt, open to remote work.",
    contactLabel: "Get in touch",
    resumeLabel: "View résumé",
  },
  languages: ["Arabic", "English", "Bangla", "Urdu", "Hindi"],
  note: "Better Code, Bigger Dreams",
} as const;
