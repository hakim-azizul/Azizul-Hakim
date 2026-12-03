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
  resume: "/Azizul-Hakim-Resume.pdf",
  repositories: "https://github.com/hakim-azizul?tab=repositories",
} as const;

export const emailHref = `mailto:${socials.email}`;
