/**
 * Journey / timeline content.
 * TODO: confirm exact dates and wording for each entry before Phase 6.
 * Only facts already supplied by the owner are listed here.
 */

export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  description: string;
  period: string;
  kind: "education" | "project";
}

export const timeline: TimelineEntry[] = [
  {
    id: "al-azhar-university",
    title: "Undergraduate studies, Arabic section",
    organization: "Al-Azhar University, Egypt",
    description: "Faculty of Sharia and Law. Currently pursuing undergraduate studies in the Arabic section.",
    period: "Current",
    kind: "education",
  },
  {
    id: "full-stack-bootcamp",
    title: "Full-Stack Development Bootcamp",
    organization: "TODO: confirm provider",
    description: "Full-stack web development bootcamp.",
    period: "TODO: add dates",
    kind: "education",
  },
];
