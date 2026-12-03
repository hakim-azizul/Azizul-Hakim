/**
 * Journey / timeline content.
 * Optional fields are omitted rather than filled with placeholder text — the
 * UI never renders "TBD", "undefined" or TODO strings to visitors.
 */

export type TimelineKind = "education" | "learning" | "project" | "milestone";

export interface TimelineEntry {
  id: string;
  title: string;
  organization?: string;
  period?: string;
  description?: string;
  kind: TimelineKind;
}

export const timeline: TimelineEntry[] = [
  {
    id: "al-azhar-university",
    title: "Undergraduate studies, Arabic section",
    organization: "Al-Azhar University, Egypt",
    description:
      "Faculty of Sharia and Law. Currently pursuing undergraduate studies in the Arabic section.",
    period: "Current",
    kind: "education",
  },
  {
    id: "ai-bootcamp",
    title: "AI-Based Full-Stack Web Development Bootcamp",
    period: "Jun 2026 – Jan 2027",
    kind: "learning",
  },
  {
    id: "built-mentorlagbe",
    title: "Built MentorLagbe",
    kind: "project",
    description:
      "A full-stack platform with role-based access control, Stripe payments, JWT authentication with JWKS, and server-side search and sorting.",
  },
];
