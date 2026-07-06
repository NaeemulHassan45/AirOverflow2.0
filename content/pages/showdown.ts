import type {
  FeatureCardItem,
  PageHeroAction,
  TrainingTrackRecord,
} from "@/types/content";

export const SHOWDOWN_PAGE = {
  metadata: {
    title: "Showdown — Competitive CTF Platform",
    description:
      "Showdown is AirOverflow's head-to-head CTF competition platform for universities, enterprises, and national events globally. Real-time scoreboards, multi-category challenges.",
  },
  breadcrumbCurrent: "Showdown",
  hero: {
    eyebrow: "Competitive CTF Platform",
    title: {
      lead: "Showdown — Where Skills",
      accent: "Go Head-to-Head",
    },
    description:
      "Purpose-built competitive CTF platform for organized cybersecurity competitions at any scale — from university inter-departmental matches to national and international events.",
    actions: [
      {
        label: "⟶ \u00a0Host a Competition",
        href: "/contact",
        variant: "primary",
      },
      {
        label: "Explore Warzone",
        href: "/products/warzone",
        variant: "outline",
      },
    ] satisfies PageHeroAction[],
  },
  features: {
    eyebrow: "Platform Features",
    titleLead: "Everything You Need to",
    titleAccent: "Run World-Class CTFs",
    items: [
      {
        icon: "📊",
        title: "Real-Time Scoreboard",
        description:
          "Dynamic, live team rankings with solve tracking. Watch the competition unfold in real time with smooth animations and instant updates.",
      },
      {
        icon: "🎯",
        title: "Multi-Category Challenges",
        description:
          "Full challenge support across cryptography, pwn/binary exploitation, web exploitation, forensics, reverse engineering, and OSINT.",
      },
      {
        icon: "🔒",
        title: "Private Competitions",
        description:
          "Host private, invitation-only competitions for your organization, university, or corporate team. White-label branding options available.",
      },
      {
        icon: "✏️",
        title: "Challenge Author Tools",
        description:
          "Create, test, and publish custom challenges directly on the platform. Build your organization's own challenge library and share with participants.",
      },
      {
        icon: "🛡️",
        title: "Anti-Cheat & Security",
        description:
          "Flag-sharing detection, rate limiting, and behavioral monitoring to ensure competition integrity across all events.",
      },
      {
        icon: "📈",
        title: "Post-Event Analytics",
        description:
          "Time-to-solve, solve rates, participant skill mapping, and team performance reports — actionable insights for organizers and participants.",
      },
    ] satisfies FeatureCardItem[],
  },
  trackRecord: {
    eyebrow: "Track Record",
    titleLead: "Competitions We've",
    titleAccent: "Hosted",
    items: [
      {
        title: "Pakistan Cybersecurity Challenge (PCC 2022–2025)",
        description:
          "Pakistan's premier national cybersecurity competition, organized by AirOverflow in collaboration with NCCS. Four consecutive years — 2022, 2023, 2024, and 2025.",
      },
      {
        title: "AirOverflow International CTF 2024",
        description:
          "International open CTF competition hosted on Showdown platform, drawing participants from across the globe with challenges across all major categories.",
      },
      {
        title: "UCP Takra 2025",
        description:
          "University-level CTF competition organized for University of Central Punjab participants in 2025.",
      },
      {
        title: "Cyber Siege CTF 2024",
        description:
          "Competitive CTF event organized in 2024 for security professionals and students.",
      },
    ] satisfies TrainingTrackRecord[],
  },
} as const;
