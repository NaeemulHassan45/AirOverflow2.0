import type { InfoBoxItem, PageHeroAction } from "@/types/content";

export const HUNTMEDOWN_PAGE = {
  metadata: {
    title: "HuntMeDown — Bug Bounty Platform",
    description:
      "HuntMeDown is AirOverflow's complete bug bounty platform for organizations and ethical researchers worldwide. Responsible vulnerability disclosure done right.",
  },
  breadcrumbCurrent: "HuntMeDown",
  hero: {
    eyebrow: "Bug Bounty Platform",
    title: {
      lead: "HuntMeDown — Let the World's Best",
      accent: "Researchers Find",
      line2: "What Your Team Missed",
    },
    description:
      "Complete bug bounty platform connecting organizations with vetted ethical researchers for continuous responsible vulnerability disclosure. Open to companies worldwide.",
    actions: [
      {
        label: "⟶ \u00a0Launch a Programme",
        href: "/contact",
        variant: "primary",
      },
      {
        label: "Join as Researcher",
        href: "/contact",
        variant: "outline",
      },
    ] satisfies PageHeroAction[],
  },
  organizations: {
    eyebrow: "For Organizations",
    titleLead: "Open Your Systems.",
    titleAccent: "Reward What Matters.",
    features: [
      "Launch a private or public bug bounty program in hours, not weeks",
      "Define scope, out-of-scope rules, and reward tiers with complete transparency",
      "Receive triaged, validated, and reproducible reports — not raw scanner output",
      "Pay only for valid, in-scope, confirmed findings",
      "Continuous coverage from a growing global community of researchers",
      "Supplement periodic pentests with ongoing researcher-driven discovery",
    ],
    cta: {
      label: "Launch Your Programme",
      href: "/contact",
      variant: "primary",
    } satisfies PageHeroAction,
  },
  researchers: {
    eyebrow: "For Researchers",
    titleLead: "Hunt. Report.",
    titleAccent: "Get Paid.",
    features: [
      "Browse live programs and select targets matched to your skillset",
      "Submit findings through a structured, evidence-based reporting flow",
      "Earn bounties for Critical, High, Medium, and Low severity findings",
      "Build a public Hall of Fame profile with verified CVEs and credits",
      "Access private programs by invitation based on reputation score",
      "Open to researchers globally — no geographic restrictions",
    ],
    cta: {
      label: "Join as Researcher",
      href: "/contact",
      variant: "outline",
    } satisfies PageHeroAction,
  },
  whyBugBounty: {
    eyebrow: "Why Bug Bounty",
    titleLead: "Periodic Pentests + Continuous Bug Bounty =",
    titleAccent: "Complete Coverage",
    items: [
      {
        label: "Periodic Pentest",
        text: "Finds what is vulnerable now. Delivered on a schedule. Scope-limited. Point-in-time. Essential for compliance and baseline assurance.",
      },
      {
        label: "Continuous Bug Bounty",
        text: "Finds what becomes vulnerable next — the moment a new feature ships, a dependency is updated, or a misconfiguration slips through. Always on.",
      },
      {
        label: "Together",
        text: "HuntMeDown combines the economics of crowdsourced security with the quality control of a managed, triaged platform — the strongest coverage posture available.",
      },
    ] satisfies InfoBoxItem[],
  },
} as const;
