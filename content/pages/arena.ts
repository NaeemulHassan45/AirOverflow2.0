import type {
  FeatureCardItem,
  InfoBoxItem,
  PageHeroAction,
  StatItem,
} from "@/types/content";

export const ARENA_PAGE = {
  metadata: {
    title: "Arena — Global Cybersecurity Training Platform",
    description:
      "Arena is AirOverflow's global multi-tenant VLE/VTE platform for cybersecurity education — CTF competitions, attack & defense labs, wargames, and courses. Open worldwide.",
  },
  breadcrumbCurrent: "Arena",
  hero: {
    eyebrow: "Global VLE/VTE Platform",
    title: {
      lead: "Arena —",
      accent: "Spar Against the Best.",
      line2: "Become the Best.",
    },
    description:
      "Global multi-tenant Virtual Learning & Training Environment for cybersecurity education. CTF competitions, attack & defense labs, wargames, and structured courses — open to learners and organizations worldwide.",
    actions: [
      {
        label: "⟶ \u00a0Get Access",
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
  stats: [
    {
      count: 1000,
      suffix: "+",
      label: "Users",
      sub: "Onboarded in 2 months",
    },
    {
      count: 500,
      suffix: "+",
      label: "Wargames",
      sub: "Community + team",
    },
    {
      count: 10,
      suffix: "+",
      label: "Courses",
      sub: "Beginner to advanced",
    },
    {
      count: 10,
      suffix: "+",
      label: "Competitions",
      sub: "Organized globally",
    },
  ] satisfies StatItem[],
  features: {
    eyebrow: "Core Modules",
    titleLead: "What's",
    titleAccent: "Inside Arena",
    items: [
      {
        icon: "🏁",
        title: "CTF Competitions",
        description:
          "Real-time, gamified Capture-the-Flag environments covering cryptography, reverse engineering, web exploitation, binary exploitation, forensics, and OSINT. Organizations can host private branded competitions on Arena for their teams or events.",
      },
      {
        icon: "⚔️",
        title: "Attack & Defense Labs",
        description:
          "Immersive environments where users engage in sophisticated attack and defense scenarios simultaneously. Participants develop a holistic understanding of both offensive tactics and defensive strategies in a safe, controlled setting.",
      },
      {
        icon: "🎮",
        title: "War Games",
        description:
          "Complex cyber conflict simulations for teams to practice incident response, coordination, and strategic thinking under genuine time pressure. 500+ challenges with new content added continuously by both AirOverflow and the global community.",
      },
      {
        icon: "📚",
        title: "Structured Courses",
        description:
          "Guided training from foundational cybersecurity concepts to advanced low-level exploitation and Active Directory attacks. Courses mapped to international skill frameworks and updated regularly to reflect the current threat landscape.",
      },
      {
        icon: "🖥️",
        title: "Hands-on Lab Modules",
        description:
          "Dedicated lab environments with pre-configured vulnerable machines. Students apply theoretical knowledge in realistic, safe conditions — building the muscle memory demanded by real-world cyber challenges.",
      },
      {
        icon: "🏢",
        title: "Organization Deployment",
        description:
          "Private tenant deployment for organizations — branded cybersecurity training environment for employees, students, or members. Custom challenge libraries, private competition hosting, leaderboards, and progress reporting.",
      },
    ] satisfies FeatureCardItem[],
  },
  audience: {
    eyebrow: "Who Uses Arena",
    titleLead: "Built for",
    titleAccent: "Everyone",
    titleRest: "in Cybersecurity",
    items: [
      {
        label: "Individual Learners",
        text: "Students and early-career professionals worldwide building foundational and advanced cybersecurity skills at their own pace, competing on global leaderboards.",
      },
      {
        label: "IT & Security Teams",
        text: "Enterprises using Arena for continuous upskilling, team competitions, and cyber readiness drills — keeping practitioners sharp between professional engagements.",
      },
      {
        label: "Universities & Colleges",
        text: "Academic institutions running structured cybersecurity degree and diploma programmes with practical lab components that connect learning to real-world attack scenarios.",
      },
      {
        label: "Government & Military",
        text: "Government agencies and military cyber units running national cyber readiness exercises, internal training programmes, and classified scenario-based drills.",
      },
      {
        label: "Event Organizers",
        text: "Organizations using Arena's Showdown module to host public or private CTF competitions at any scale — from university inter-department events to national championships.",
      },
      {
        label: "Corporates",
        text: "Organizations deploying Arena as a white-label or private tenant environment for their security teams, developers, and employees — with custom content and reporting.",
      },
    ] satisfies InfoBoxItem[],
  },
} as const;
