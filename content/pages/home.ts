import type { StatItem } from "@/types/content";

export const HOME_HERO_STATS = [
  { value: "1,000", suffix: "+", label: "Platform Users" },
  { value: "500", suffix: "+", label: "Wargames" },
  { value: "11", suffix: "+", label: "Certifications" },
] as const;

export const HOME_STATS: StatItem[] = [
  {
    count: 1000,
    suffix: "+",
    label: "Arena Users",
    sub: "Onboarded in 2 months",
  },
  {
    count: 500,
    suffix: "+",
    label: "Wargame Challenges",
    sub: "Community + team",
  },
  {
    count: 10,
    suffix: "+",
    label: "Competitions",
    sub: "Organized globally",
  },
  {
    count: 11,
    suffix: "+",
    label: "Certifications",
    sub: "OSCP+, OSED, CREST…",
  },
];
