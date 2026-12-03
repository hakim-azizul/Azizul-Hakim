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
    id: "full-stack-bootcamp",
    title: "Full-Stack Web Development Bootcamp",
    // TODO(azizul): add the bootcamp provider.
    // TODO(azizul): add the bootcamp dates.
    description: "Full-stack web development bootcamp.",
    kind: "learning",
  },
];
