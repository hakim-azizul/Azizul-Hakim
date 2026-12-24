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
  role: "Full-Stack Web Developer",
  email: "hakimsanny898@gmail.com",
  github: {
    label: "GitHub",
    href: "https://github.com/hakim-azizul",
    handle: "hakim-azizul",
  } satisfies SocialProfile,
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/azizul-hakim-4a2a30240/",
    handle: "Azizul Hakim",
  } satisfies SocialProfile,
  siteUrl: "https://azizul-hakim-drab.vercel.app",
  resume: "/Resume Of Azizul Hakim_Full-Stack Developer.pdf",
  /** File name every CV download link saves as. */
  cvFileName: "Azizul-Hakim-CV.pdf",
  repositories: "https://github.com/hakim-azizul?tab=repositories",
  contact: {
    eyebrow: "Keep In Touch",
    headline: "Let's build something great together",
    message:
      "I'm open to full-stack and back-end roles, remote or in Egypt. If you have a project or a position in mind, send me a message.",
    subject: "Hello Azizul",
  },
} as const;

export const emailHref = `mailto:${socials.email}`;
