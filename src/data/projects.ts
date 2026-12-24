/**
 * Project content. UI components render from this file only.
 * Screenshots are local copies in /public/projects/.
 * `problem` / `solution` / `features` are condensed from each project's existing
 * description — no new claims were added.
 */

export type ProjectCategory = "Full-Stack" | "Frontend";

export interface Project {
  slug: string;
  title: string;
  badge: string;
  category: ProjectCategory;
  isShowcase?: boolean;
  description: string;
  problem: string;
  solution?: string;
  features?: string[];
  labelChips?: string[];
  tags: string[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  liveLink: string;
  githubLink: string;
  /** Small muted line shown under the showcase buttons. */
  note?: string;
}

export const projects: Project[] = [
  {
    slug: "bechedaw",
    title: "Bechedaw",
    badge: "Featured",
    category: "Full-Stack",
    isShowcase: true,
    description:
      'A full-stack marketplace for second-hand goods in Bangladesh. Admins vet every seller, buyers pay through Stripe, and each item can only be sold once. Ask Bechu, the AI assistant, for "a used iPhone under 30,000 BDT in Dhaka" and it answers with real listings.',
    problem: "A second-hand marketplace for Bangladesh with vetted sellers and Stripe payments.",
    labelChips: ["AI Assistant", "Stripe Checkout", "3 Role Dashboards", "JWT + JWKS"],
    features: [
      "AI backed by real data: Gemini picks the listings, the API reloads price and availability from MongoDB",
      "No double-selling: items are reserved during checkout and released safely after a cancelled payment",
      "Buyer, seller and admin dashboards with charts built on MongoDB aggregation pipelines",
      "One secure login across separately deployed Next.js and Express apps",
    ],
    tags: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Stripe", "Gemini API", "Better Auth"],
    image: "/projects/bechedaw.png",
    imageWidth: 1741,
    imageHeight: 877,
    liveLink: "https://bechedaw-kappa.vercel.app",
    githubLink: "https://github.com/hakim-azizul/bechedaw",
    note: "Demo logins and a Stripe test card are in the README.",
  },
  {
    slug: "mentorlagbe",
    title: "MentorLagbe",
    badge: "Featured",
    category: "Full-Stack",
    description:
      "A full-stack tuition marketplace designed to connect students with tutors through a secure and transparent platform. Features admin-approved tuition listings, student applications, role-based dashboards, bookmarking, and Stripe-powered Pro subscriptions with secure payment verification. Built with persistent UI state, protected APIs, and a scalable client-server architecture.",
    problem: "Connecting students with tutors through a secure, transparent marketplace.",
    labelChips: ["RBAC", "Stripe", "JWT + JWKS", "Server-side search"],
    features: [
      "Role-based access control (RBAC) to restrict what each user role can access",
      "Stripe payment gateway integration",
      "JWT authentication with JWKS for token verification",
      "Server-side search and sorting driven by URLSearchParams, so the view state lives in the URL",
    ],
    tags: ["Next.js", "TypeScript", "MongoDB", "Express.js", "JWT", "Stripe"],
    image: "/projects/mentorlagbe.png",
    imageWidth: 1741,
    imageHeight: 877,
    liveLink: "https://mentor-lagbe-seven.vercel.app",
    githubLink: "https://github.com/hakim-azizul/MentorLagbe",
  },
  {
    slug: "booknook",
    title: "BookNook",
    badge: "New",
    category: "Full-Stack",
    description:
      "A full-stack digital library management application designed to provide readers and administrators with a seamless experience for browsing, borrowing, and managing books. Built with high performance, intuitive UX, and secure access control in mind.",
    problem: "Readers and administrators need one place to browse, borrow and manage books securely.",
    solution:
      "A full-stack digital library with an intuitive experience and secure access control.",
    features: [
      "Browse the book catalog",
      "Borrow and manage books",
      "Reader and administrator views",
      "Secure access control",
    ],
    tags: ["Next.js", "TypeScript", "MongoDB", "Express.js", "BetterAuth", "JWT"],
    image: "/projects/booknook.png",
    imageWidth: 1868,
    imageHeight: 903,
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
    problem: "Comparing daily-essential prices across regions in Bangladesh.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Tailwind", "BetterAuth"],
    image: "/projects/bazador.png",
    imageWidth: 1882,
    imageHeight: 940,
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
    problem: "Organizing daily exercises, saved routines and progress in one planner.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    image: "/projects/fitlog.png",
    imageWidth: 1857,
    imageHeight: 941,
    liveLink: "https://fit-log-teal-seven.vercel.app/",
    githubLink: "https://github.com/hakim-azizul/Fit-Log",
  },
  {
    slug: "devstack",
    title: "DevStack",
    badge: "React",
    category: "Frontend",
    description:
      "DevStack is a dynamic, responsive web application designed to help developers seamlessly explore frontend, backend, database, and tooling options. ",
    problem: "Exploring frontend, backend, database and tooling options in one place.",
    tags: ["React", "TypeScript", "Vite", "Tailwind"],
    image: "/projects/devstack.png",
    imageWidth: 1896,
    imageHeight: 937,
    liveLink: "https://dev-stack-sandy.vercel.app/",
    githubLink: "https://github.com/hakim-azizul/DevStack",
  },
];

export const showcaseProject = projects.find((project) => project.isShowcase);
export const gridProjects = projects.filter((project) => !project.isShowcase);
