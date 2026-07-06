import type { ServicePageContent } from "@/types/content";
import { SERVICE_DETAIL_ACTIONS } from "@/content/service-detail-shared";

export const RED_TEAMING_PAGE: ServicePageContent = {
  metadata: {
    title: "Red Teaming & Adversary Simulation",
    description:
      "Full-scope adversary simulation mapped to real threat profiles. Our OSEP, CREST, and Red Team Ops I & II certified operators emulate nation-state and criminal threat actors to expose gaps in your people, processes, and technology — and measure your detection and response capability.",
  },
  breadcrumbCurrent: "Red Teaming",
  hero: {
    eyebrow: "Service",
    title: "🎯 Red Teaming & Adversary Simulation",
    subtitle: "Think Like an Attacker. Expose the Gaps Your Defenses Miss.",
    description:
      "Full-scope adversary simulation mapped to real threat profiles. Our OSEP, CREST, and Red Team Ops I & II certified operators emulate nation-state and criminal threat actors to expose gaps in your people, processes, and technology — and measure your detection and response capability.",
    tags: [
      "OSEP",
      "Red Team Ops I",
      "Red Team Ops II",
      "eWPTX",
      "AD Attacks",
      "APT Simulation",
      "Detection Testing",
      "MITRE ATT&CK",
    ],
    primaryCta: SERVICE_DETAIL_ACTIONS[0],
    secondaryCta: SERVICE_DETAIL_ACTIONS[1],
  },
  scope: {
    eyebrow: "Scope",
    titleAccent: "Test & Assess",
    boxes: [
      {
        label: "Initial Access",
        items: [
          "Spear-phishing and business email compromise simulation",
          "External vulnerability exploitation",
          "Social engineering and vishing",
          "Physical intrusion simulation (if in scope)",
        ],
      },
      {
        label: "Persistence & Lateral Movement",
        items: [
          "Active Directory attacks and escalation paths",
          "Credential harvesting and pass-the-hash",
          "Covert C2 communication channels",
          "Living-off-the-land (LotL) techniques",
        ],
      },
      {
        label: "Objective Achievement",
        items: [
          "Access to crown-jewel data or critical systems",
          "Operational disruption capability demonstration",
          "Full attack chain documentation with evidence",
          "Dwell time and detection measurement",
        ],
      },
      {
        label: "Detection & Response Testing",
        items: [
          "What your SOC, EDR, and SIEM caught vs. missed",
          "Alert fidelity and mean-time-to-detect (MTTD) measurement",
          "Incident response capability assessment",
          "Recommendations to close detection gaps",
        ],
      },
    ],
  },
  process: {
    left: {
      eyebrow: "Process",
      titleLead: "Our",
      titleAccent: "Methodology",
      items: [
        "Threat Intelligence Profiling — identify the most realistic adversaries targeting your sector.",
        "Initial Access — spear-phishing, external exploitation, social engineering, physical intrusion simulation.",
        "Persistence — establish footholds and maintain stealth access across the environment.",
        "Lateral Movement — AD attacks, credential harvesting, pivoting, and internal reconnaissance.",
        "Objective Achievement — demonstrate access to crown-jewel data or critical systems.",
        "Debrief & Detection Report — detailed narrative of what was done, what was caught, and what wasn't.",
      ],
    },
    right: {
      eyebrow: "Output",
      titleLead: "What You",
      titleAccent: "Receive",
      items: [
        "Full red team attack narrative — a clear, actionable story your CISO and board can read.",
        "Detection & response assessment — what your SOC caught vs. what went undetected.",
        "Executive summary with business-risk framing for leadership.",
        "Technical deep-dive with full attack timeline, TTPs, and MITRE ATT&CK mapping.",
        "Prioritized recommendations to close detection and hardening gaps.",
      ],
    },
  },
  faq: [
    {
      question: "What is the difference between a red team and a pentest?",
      answer:
        "A pentest finds as many vulnerabilities as possible within a defined scope. A red team exercise simulates a real adversary campaign with a specific objective — testing whether your team can detect and respond, not just finding vulnerabilities.",
    },
    {
      question: "How long does a red team engagement take?",
      answer:
        "Typical engagements run 2–4 weeks. Scope, environment complexity, and objective complexity all affect duration. We agree on timeline and rules of engagement upfront.",
    },
    {
      question: "Will we know when the red team is active?",
      answer:
        "That depends on your engagement model. Full red team exercises are covert — your blue team is not notified. Purple team exercises involve collaboration. We agree on the model that serves your goals best.",
    },
    {
      question: "What access do you need?",
      answer:
        "Typically none for external initial access. If testing internal controls only, we may start from a foothold as agreed. Full scope details are confirmed before engagement start.",
    },
  ],
};
