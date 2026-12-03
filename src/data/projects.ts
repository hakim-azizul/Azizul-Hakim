/**
 * Project content. UI components render from this file only.
 * Screenshots are local copies in /public/projects/ (originals kept in /public/project/).
 */

export type ProjectCategory = "Full-Stack" | "Frontend";

export interface Project {
  slug: string;
  title: string;
  badge: string;
  category: ProjectCategory;
  isShowcase?: boolean;
  description: string;
  tags: string[];
  image: string;
  liveLink: string;
  githubLink: string;
}

export const projects: Project[] = [
  {
    slug: "mentorlagbe",
    title: "MentorLagbe",
    badge: "Featured",
    category: "Full-Stack",
    description:
      "A full-stack tuition marketplace designed to connect students with tutors through a secure and transparent platform. Features admin-approved tuition listings, student applications, role-based dashboards, bookmarking, and Stripe-powered Pro subscriptions with secure payment verification. Built with persistent UI state, protected APIs, and a scalable client-server architecture.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Express.js", "JWT", "Stripe"],
    image: "/projects/mentorlagbe.png",
    liveLink: "https://mentor-lagbe-seven.vercel.app",
    githubLink: "https://github.com/hakim-azizul/MentorLagbe",
  },
  {
    slug: "booknook",
    title: "BookNook",
    badge: "New",
    category: "Full-Stack",
    isShowcase: true,
    description:
      "A full-stack digital library management application designed to provide readers and administrators with a seamless experience for browsing, borrowing, and managing books. Built with high performance, intuitive UX, and secure access control in mind.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Express.js", "BetterAuth", "JWT"],
    image: "/projects/booknook.png",
    liveLink: "https://book-nook-mocha.vercel.app/",
    githubLink: "https://github.com/hakim-azizul/BookNook",
  },
  {
    slug: "bazador",
    title: "BazarDor",
    badge: "Featured",
    category: "Full-Stack",
    description:
      "A market price tracking platform for daily essentials in Bangladesh. Compare prices across regions, track changes and manage your profile with secure authentication.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Tailwind", "BetterAuth"],
    image: "/projects/bazador.png",
    liveLink: "https://bazar-dor-henna-iota.vercel.app/",
    githubLink: "https://github.com/hakim-azizul/bazar-dor",
  },
  {
    slug: "fitlog",
    title: "FitLog",
    badge: "New",
    category: "Frontend",
    description:
      "A workout planner app to organize your daily exercises, save routines and track progress. Sort by duration, calories or alphabetical order.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    image: "/projects/fitlog.png",
    liveLink: "https://fit-log-teal-seven.vercel.app/",
    githubLink: "https://github.com/hakim-azizul/Fit-Log",
  },
  {
    slug: "book-vibe",
    title: "Book-Vibe",
    badge: "New",
    category: "Frontend",
    description:
      "A book discovery and reading tracker that helps users explore books, manage reading lists and track reading progress.",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/projects/book-vibe.png",
    liveLink: "https://book-vibe-five-dusky.vercel.app/",
    githubLink: "https://github.com/hakim-azizul/Book-Vibe",
  },
  {
    slug: "devstack",
    title: "DevStack",
    badge: "React",
    category: "Frontend",
    description:
      "DevStack is a dynamic, responsive web application designed to help developers seamlessly explore frontend, backend, database, and tooling options. ",
    tags: ["React", "TypeScript", "Vite", "Tailwind"],
    image: "/projects/devstack.png",
    liveLink: "https://dev-stack-sandy.vercel.app/",
    githubLink: "https://github.com/hakim-azizul/DevStack",
  },
];
