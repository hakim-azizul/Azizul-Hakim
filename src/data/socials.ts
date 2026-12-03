/**
 * Single source of truth for identity and contact information.
 * UI components must import from here instead of hardcoding URLs or emails.
 */

export interface SocialProfile {
  label: string;
  href: string;
  handle: string;
}

export const socials = {
  name: "Azizul Hakim",
  role: "Junior Full-Stack Web Developer",
  email: "hakimsanny898@gmail.com",
  github: {
    label: "GitHub",
    href: "https://github.com/hakim-azizul",
    handle: "hakim-azizul",
  } satisfies SocialProfile,
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/azizul-hakim-4a2a30240/",
    handle: "linkedin.com/in/azizul-hakim-4a2a30240/",
  } satisfies SocialProfile,
  // TODO(azizul): replace with the real deployed URL (used for SEO metadata only).
  siteUrl: "https://PORTFOLIO_URL",
  resume: "/Azizul-Hakim-Resume.pdf",
  repositories: "https://github.com/hakim-azizul?tab=repositories",
  contact: {
    eyebrow: "Keep In Touch",
    headline: "Let's build something great together",
    message:
      "I'm currently open to new opportunities in back-end development. Feel free to reach out if you'd like to collaborate or just say hello!",
    subject: "Hello Azizul",
  },
} as const;

export const emailHref = `mailto:${socials.email}`;
