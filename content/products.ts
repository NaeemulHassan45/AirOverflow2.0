import type { ProductCard, ProductHubCard } from "@/types/content";

export const HOME_PRODUCTS: ProductCard[] = [
  {
    title: "Vortex",
    description:
      "Autonomous AI penetration testing engine. Thinks, adapts, and exploits like a seasoned red teamer — zero humans in the loop. 100% precision.",
    href: "/products/vortex",
    tags: [{ label: "AI · PTaaS · Autonomous", variant: "cyan" }],
    featured: true,
  },
  {
    title: "Arena",
    description:
      "Global multi-tenant cybersecurity training platform — CTF competitions, attack & defense labs, wargames, and structured courses.",
    href: "/products/arena",
    tags: [{ label: "Global VLE/VTE · PaaS" }],
  },
  {
    title: "Showdown",
    description:
      "Head-to-head CTF competition platform for universities, enterprises, and national events at any scale, globally.",
    href: "/products/showdown",
    tags: [{ label: "Competitive · CTF" }],
  },
  {
    title: "Warzone",
    description:
      "Teams attack and defend simultaneously in real time — the most realistic cyber conflict simulation available.",
    href: "/products/warzone",
    tags: [{ label: "Attack · Defense · Real-Time" }],
  },
  {
    title: "HuntMeDown",
    description:
      "Complete bug bounty platform connecting organizations with vetted ethical researchers for continuous responsible disclosure.",
    href: "/products/huntmedown",
    tags: [{ label: "Bug Bounty · Disclosure" }],
  },
  {
    title: "More Coming",
    description:
      "AirOverflow continuously builds new tools for the cybersecurity community.",
    href: "/contact",
    placeholder: true,
  },
];

export const PRODUCTS_HUB: ProductHubCard[] = [
  {
    title: "Vortex",
    description:
      "Autonomous AI penetration testing engine. Thinks, adapts, and exploits like a seasoned red teamer — with no humans in the loop. Part of a complete PTaaS platform with Cloud Audit, DAST, AI Code Scans, and Threat Intelligence.",
    href: "/products/vortex",
    linkLabel: "Explore Vortex →",
    tags: [
      { label: "AI · Autonomous · PTaaS", variant: "cyan" },
      { label: "LIVE", variant: "red" },
    ],
    layout: "featured",
    features: [
      "White-box, black-box & gray-box testing autonomously",
      "4 engagement depths: 30 min → 6 hour deep scans",
      "100% precision · 0 false positives · 76.5% recall",
      "Compliance: SOC 2, ISO 27001, PCI-DSS, HIPAA, NIST, GDPR",
    ],
    terminalTitle: "vortex@airoverflow — autonomous-engine",
  },
  {
    title: "Arena",
    description:
      "Global multi-tenant cybersecurity training platform. CTF competitions, attack & defense labs, wargames, and structured courses — open to learners and organizations worldwide.",
    href: "/products/arena",
    linkLabel: "Explore Arena →",
    tags: [{ label: "Global · VLE/VTE · PaaS" }],
    layout: "standard",
    stats: [
      { value: "1,000+", label: "Users in 2 months" },
      { value: "500+", label: "Wargame challenges" },
    ],
  },
  {
    title: "Showdown",
    description:
      "Head-to-head CTF competition platform for universities, enterprises, and national events. Real-time scoreboards, multi-category challenges, private competitions, and post-event analytics.",
    href: "/products/showdown",
    linkLabel: "Explore Showdown →",
    tags: [{ label: "Competitive · CTF · Global" }],
    layout: "standard",
  },
  {
    title: "Warzone",
    description:
      "Teams attack opponents' systems while defending and patching their own — simultaneously, in real time. The most realistic cyber conflict simulation for SOC teams, military, and universities.",
    href: "/products/warzone",
    linkLabel: "Explore Warzone →",
    tags: [{ label: "Attack · Defense · Real-Time" }],
    layout: "standard",
  },
  {
    title: "HuntMeDown",
    description:
      "Complete bug bounty platform connecting organizations with vetted ethical researchers for continuous, responsible vulnerability disclosure. Open to companies worldwide.",
    href: "/products/huntmedown",
    linkLabel: "Explore HuntMeDown →",
    tags: [{ label: "Bug Bounty · Disclosure" }],
    layout: "standard",
  },
];
