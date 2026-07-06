import type {
  FeatureCardItem,
  InfoBoxItem,
  PageHeroAction,
} from "@/types/content";

export const WARZONE_PAGE = {
  metadata: {
    title: "Warzone — Real-Time Attack & Defense Platform",
    description:
      "Warzone is AirOverflow's real-time attack and defense platform. Teams attack opponents' systems while defending and patching their own simultaneously.",
  },
  breadcrumbCurrent: "Warzone",
  hero: {
    eyebrow: "Attack & Defense Simulation",
    title: {
      lead: "Warzone —",
      attack: "Attack.",
      defend: "Defend.",
      line2: "Adapt. Repeat.",
    },
    description:
      "Teams attack opponents' systems while defending and patching their own — simultaneously, in real time. The most realistic simulation of operational cyber conflict available globally.",
    actions: [
      {
        label: "⟶ \u00a0Run a Warzone Exercise",
        href: "/contact",
        variant: "primary",
      },
      {
        label: "Explore Showdown",
        href: "/products/showdown",
        variant: "outline",
      },
    ] satisfies PageHeroAction[],
  },
  why: {
    eyebrow: "Why Warzone",
    titleLead: "The Gap Between",
    titleAccent: "Training and Reality",
    items: [
      {
        label: "CTF Limitations",
        text: "Traditional CTF competitions test offensive skills in isolation. You find flags. You don't defend anything. Real cyber operations require both — simultaneously, under time pressure, against real opponents.",
      },
      {
        label: "Warzone Difference",
        text: "In Warzone, your team is attacking opponents' services while your own services are being attacked. You must find vulnerabilities, write patches, deploy fixes, and maintain availability — all at once. That is real operational pressure.",
      },
    ] satisfies InfoBoxItem[],
  },
  features: {
    eyebrow: "Features",
    titleLead: "Platform",
    titleAccent: "Capabilities",
    items: [
      {
        title: "Simultaneous Attack & Defense",
        description:
          "Full red vs. blue operations in one environment — attack opponents' services while defending your own in real time.",
      },
      {
        title: "Persistent Scoring",
        description:
          "Points awarded for services kept alive and flags captured from opponents. Service availability is continuously monitored.",
      },
      {
        title: "Defend by Patching",
        description:
          "Automated infrastructure means teams defend by fixing vulnerabilities and deploying patches — not just blocking ports.",
      },
      {
        title: "Real SLA Pressure",
        description:
          "Service availability monitoring simulates real operational pressure — just like in an actual SOC or production environment.",
      },
      {
        title: "Scalable Events",
        description:
          "From small teams of 4 to national-scale events with hundreds of participants across multiple simultaneous Warzone instances.",
      },
      {
        title: "Post-Match Analysis",
        description:
          "Full attack timeline, flag capture log, service uptime history, and per-team performance breakdown for after-action review.",
      },
    ] satisfies FeatureCardItem[],
  },
  useCases: {
    eyebrow: "Use Cases",
    titleLead: "Who Runs",
    titleAccent: "Warzone",
    items: [
      {
        label: "Military Cyber Units",
        text: "National cyber defense exercises simulating state-sponsored threat scenarios. Builds team coordination, communication, and decision-making under operational pressure.",
      },
      {
        label: "SOC Teams & Enterprises",
        text: "Red vs. blue drills for security operations centers, testing real detection and response capability against live adversarial pressure — not simulated alerts.",
      },
      {
        label: "Universities & Colleges",
        text: "Cybersecurity degree programs running practical attack and defense exercises as part of curriculum, preparing students for real operational environments.",
      },
      {
        label: "National Competitions",
        text: "National and international cybersecurity championships running Warzone as the flagship competitive format, producing the most skilled, operationally-ready cyber defenders.",
      },
    ] satisfies InfoBoxItem[],
  },
} as const;
