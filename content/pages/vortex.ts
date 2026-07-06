import type {
  FaqItem,
  FeatureCardItem,
  InfoBoxItem,
  PageHeroAction,
  PricingTier,
  StepItem,
} from "@/types/content";

export interface BenchmarkStat {
  main: string;
  unit?: string;
  unitSize?: string;
  label: string;
  sub?: string;
}

export const VORTEX_PAGE = {
  metadata: {
    title: "Vortex — Autonomous AI Penetration Testing",
    description:
      "Vortex is AirOverflow's autonomous AI pentest engine. PTaaS with cloud audits, DAST, AI code scans, threat intelligence. 100% precision, zero false positives.",
  },
  breadcrumbCurrent: "Vortex",
  hero: {
    badge: "AI Engine — Live",
    eyebrow: "Autonomous PTaaS",
    title: {
      lead: "Vortex —",
      accent: "AI That Hacks You",
      line2: "Before They Do",
    },
    description:
      "Autonomous AI penetration testing engine. Thinks, adapts, and exploits like a seasoned red teamer — with no humans in the loop. Part of a complete PTaaS platform.",
    actions: [
      {
        label: "⟶ \u00a0Run First Scan",
        href: "/contact",
        variant: "primary",
      },
      {
        label: "View Pricing",
        href: "#pricing",
        variant: "outline",
      },
    ] satisfies PageHeroAction[],
  },
  problem: {
    eyebrow: "The Problem",
    titleLead: "Security Teams Are",
    titleAccent: "Stuck",
    items: [
      {
        label: "Legacy Pentesting",
        text: "Expensive, slow, and point-in-time. A single mid-market pentest takes weeks to schedule and produces a PDF that is stale the day it lands. Once or twice a year at best.",
      },
      {
        label: "Traditional Scanners",
        text: "Nessus, ZAP, Prowler, and Snyk are fast but fragmented across five tools. They produce low-signal noise and miss the creative, multi-step attack paths real adversaries use.",
      },
    ] satisfies InfoBoxItem[],
    callout: {
      before: "Neither gives you ",
      emphasis: "continuous, realistic, adversary-grade coverage",
      middle: " at a price that fits a monthly budget. ",
      accent: "Vortex is built to close that gap.",
    },
  },
  benchmark: {
    eyebrow: "Benchmark",
    titleLead: "The Numbers",
    titleAccent: "Don't Lie",
    stats: [
      {
        main: "100",
        unit: "%",
        unitSize: "28px",
        label: "Precision",
        sub: "All 48 findings validated — zero noise",
      },
      {
        main: "0",
        label: "False Positives",
        sub: "Competitors returned up to 220",
      },
      {
        main: "76.5",
        unit: "%",
        unitSize: "24px",
        label: "Recall Rate",
        sub: "Higher than every rule-based tool tested",
      },
      {
        main: "~30",
        unit: "m",
        unitSize: "24px",
        label: "Per Engagement",
        sub: "Fits inside CI/CD pipelines",
      },
    ] satisfies BenchmarkStat[],
    methodology: {
      label: "Benchmark Methodology",
      text: "SAST benchmark against an intentionally vulnerable training application. Ground truth set by hand before scoring. 48 vulnerabilities. Same source, same commit, four tools side by side. Rule-based comparators landed at 72.7%, 61.1%, and 9.5% precision. The lowest-precision competitor returned 220 false positives. Vortex returned zero.",
    },
  },
  engagementDepths: {
    eyebrow: "Engagement Depths",
    titleLead: "Four Ways to",
    titleAccent: "Engage Vortex",
    subtitle:
      "Pick the depth that matches your risk tolerance and time window.",
    items: [
      {
        tags: [{ label: "QUICK · 30 MIN", variant: "cyan" }],
        title: "Opportunistic Attacker",
        description:
          "Rapid surface sweep for known exposures and common misconfigurations. Ideal for CI/CD gates and pre-deployment checks.",
      },
      {
        tags: [{ label: "FOCUSED · 1 HOUR", variant: "cyan" }],
        title: "Targeted Attacker",
        description:
          "Concentrated testing on a specific area — an auth flow, API endpoint, or critical user journey. Perfect for post-feature validation and bug bounty prep.",
      },
      {
        tags: [{ label: "STANDARD · 3 HOURS", variant: "cyan" }],
        title: "Determined Adversary",
        description:
          "Methodical, multi-stage testing including authenticated flows. Best for sprint reviews and change validation.",
      },
      {
        tags: [{ label: "DEEP · 6 HOURS", variant: "red" }],
        title: "Advanced Threat Actor",
        description:
          "Full red-team campaign with chained exploitation, lateral thinking, and deep reconnaissance. For audits, pre-launch validation, and M&A due diligence.",
      },
    ] satisfies FeatureCardItem[],
  },
  platformModules: {
    eyebrow: "Platform Modules",
    titleLead: "One Platform,",
    titleAccent: "Five Modules",
    items: [
      {
        title: "Autonomous Scans (Vortex Engine)",
        description:
          "AI-driven autonomous penetration testing end-to-end in an isolated sandbox. Full executive report with attack chain, CWE/CVSS, and remediation guidance.",
        featured: true,
      },
      {
        title: "Application Scans (DAST)",
        description:
          "Full web-application testing on any URL. Authenticated flows, SPA-heavy apps, OpenAPI/Postman/GraphQL spec imports, and custom scope.",
      },
      {
        title: "Autonomous Code Scans",
        description:
          "AI-driven source code review. One-click GitHub integration. Catches logic bugs, auth bypasses, and multi-file vulnerabilities that rule-based SAST misses.",
      },
      {
        title: "Cloud Audit",
        description:
          "Multi-cloud posture across AWS, Azure, and GCP. Full compliance coverage spanning CIS, PCI-DSS, HIPAA, ISO 27001, SOC 2, NIST, and GDPR.",
      },
      {
        title: "M365 Assessment",
        description:
          "Microsoft 365 and Entra ID audit covering Identity, Exchange, Teams, SharePoint, and Defender. Detects weak MFA, legacy auth, and over-privileged accounts.",
      },
      {
        tags: [{ label: "NOW LIVE · EARLY ACCESS", variant: "cyan" }],
        title: "Threat Intelligence",
        description:
          "Actionable external signals: exposed credentials, brand impersonation, dark-web mentions, and newly disclosed CVEs affecting your stack. All tiers.",
        highlight: true,
      },
    ] satisfies FeatureCardItem[],
  },
  compliance: {
    eyebrow: "Compliance",
    titleLead: "Frameworks",
    titleAccent: "Auto-Mapped",
    titleRest: "in Every Report",
    subtitle:
      "Every check is auto-mapped to the relevant controls. Auditors get evidence in the format they expect — without your team manually mapping anything.",
    items: [
      "SOC 2",
      "ISO 27001",
      "PCI-DSS",
      "HIPAA",
      "NIST 800-53",
      "GDPR",
      "CIS Benchmarks",
      "OWASP Top 10",
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    titleLead: "Simple,",
    titleAccent: "Subscription-Based",
    subtitle:
      "No consulting fees. No per-scope quotes. No procurement cycles. Start small, scale as your security programme matures.",
    tiers: [
      {
        tier: "Starter",
        tierColor: "muted",
        price: "$89",
        period: "per month",
        description: "Solo devs, consultants, early-stage startups.",
        features: [
          { text: "Fast AI Engine", included: true },
          { text: "20 Cloud Audits/mo", included: true },
          { text: "5 Application Scans (DAST)", included: true },
          { text: "1 Quick Autonomous Scan (30 min)", included: true },
          { text: "1 Focused Autonomous Scan (1 hr)", included: true },
          { text: "Threat Intelligence (Early Access)", included: true },
          { text: "Branded PDF Reports", included: true },
          { text: "Email Support, 48h", included: true },
          { text: "Standard / Deep Scans", included: false },
          { text: "Custom Data Residency", included: false },
        ],
        cta: {
          label: "Get Starter",
          href: "/contact",
          variant: "outline",
        },
      },
      {
        badge: "★ Recommended",
        tier: "Pro",
        tierColor: "purple",
        price: "$449",
        priceColor: "purple",
        period: "per month",
        description: "Security teams, mid-market organizations, MSSPs.",
        featured: true,
        features: [
          { text: "Advanced AI Engine", included: true },
          { text: "100 Cloud Audits/mo", included: true },
          { text: "25 Application Scans (DAST)", included: true },
          { text: "5 Quick Autonomous Scans", included: true },
          { text: "5 Focused Autonomous Scans", included: true },
          { text: "Threat Intelligence", included: true },
          { text: "All Compliance Frameworks", included: true },
          { text: "Priority Support, 24h · 99.5% SLA", included: true },
          { text: "Standard / Deep Scans", included: false },
          { text: "On-Premise Deployment", included: false },
        ],
        cta: {
          label: "Get Pro",
          href: "/contact",
          variant: "primary",
        },
      },
      {
        tier: "Enterprise",
        tierColor: "cyan",
        price: "Custom",
        period: "from $2,500/month",
        description: "Large orgs, regulated industries, high-volume MSSPs.",
        features: [
          { text: "Flagship AI Engine", included: true },
          { text: "Custom quotas on all modules", included: true },
          { text: "Standard Scans (3 hr) — Included", included: true },
          { text: "Deep Scans (6 hr) — Included", included: true },
          { text: "Selectable Concurrent Scans", included: true },
          { text: "Resume Scan from Checkpoint", included: true },
          { text: "Custom-Branded Reports", included: true },
          { text: "Dedicated Account Manager · 99.9% SLA", included: true },
          { text: "On-Premise Deployment Option", included: true },
          { text: "Custom Data Residency", included: true },
        ],
        cta: {
          label: "Contact Sales",
          href: "/contact",
          variant: "outline",
        },
      },
    ] satisfies PricingTier[],
  },
  steps: {
    eyebrow: "How It Works",
    titleLead: "Scope to Report in",
    titleAccent: "5 Steps",
    items: [
      {
        num: "01",
        title: "Define",
        description:
          "Point Vortex at a target — URL, GitHub repo, cloud account, or M365 tenant. Pick depth.",
      },
      {
        num: "02",
        title: "Isolate",
        description:
          "Every scan spins up in its own isolated micro-VM sandbox. Zero cross-contamination.",
      },
      {
        num: "03",
        title: "Execute",
        description:
          "Vortex runs autonomously. Watch live progress stream into the dashboard.",
      },
      {
        num: "04",
        title: "Evidence",
        description:
          "Every finding captured with CVSS, screenshots, HTTP traces, attack chain, and remediation.",
      },
      {
        num: "05",
        title: "Deliver",
        description:
          "Branded executive PDF — ready for auditors, compliance, and leadership. No interpretation needed.",
      },
    ] satisfies StepItem[],
  },
  faq: [
    {
      question: "Will my auditor accept a Vortex-generated report?",
      answer:
        "Yes. Vortex produces branded executive PDF reports with methodology, findings, evidence (screenshots, HTTP traces, attack chains), CVSS scoring, and remediation guidance — auto-mapped to SOC 2, ISO 27001, PCI-DSS, HIPAA, NIST 800-53, GDPR, CIS, and OWASP Top 10.",
    },
    {
      question:
        "Is Vortex actually running the pentest or just AI-assisted reporting?",
      answer:
        "Vortex is the pentester. It plans the engagement, runs reconnaissance, chains vulnerabilities, executes exploit payloads, and confirms findings autonomously — with zero human in the loop. We use AI as the engagement driver, not the summarizer.",
    },
    {
      question: "How is Vortex different from Nessus, ZAP, or Burp?",
      answer:
        "Scanners run predefined checks and report what they find. They cannot reason about application logic, chain vulnerabilities across endpoints, or adapt strategy based on discovery. Vortex does all of that — thinking through attack paths the way a human pentester does, at machine speed.",
    },
    {
      question:
        "Is it safe to let an AI run aggressive testing against my systems?",
      answer:
        "Yes. Every scan executes inside its own isolated micro-VM sandbox that exists only for the duration of that scan. The sandbox has no access to the control plane, no cross-tenant visibility, and is destroyed when the scan completes.",
    },
    {
      question: "Can I integrate Vortex into my CI/CD pipeline?",
      answer:
        "API access is available on the Enterprise plan, supporting trigger-on-deploy, build-failing on critical findings, and SIEM/ticketing integration. Starter and Pro users trigger scans manually from the dashboard.",
    },
  ] satisfies FaqItem[],
} as const;
