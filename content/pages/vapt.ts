import type { ServicePageContent } from "@/types/content";
import { SERVICE_DETAIL_ACTIONS } from "@/content/service-detail-shared";

export const VAPT_PAGE: ServicePageContent = {
  metadata: {
    title: "Vulnerability Assessment & Penetration Testing",
    description:
      "OSCP+, CREST-certified engineers manually probe your environment, chain findings into realistic attack paths, validate every issue with a working proof-of-concept exploit, and deliver evidence-backed reports with prioritized remediation guidance.",
  },
  breadcrumbCurrent: "VAPT",
  hero: {
    eyebrow: "Service",
    title: "🔍 Vulnerability Assessment & Penetration Testing",
    subtitle: "Find Every Weakness Before Attackers Do",
    description:
      "OSCP+, CREST-certified engineers manually probe your environment, chain findings into realistic attack paths, validate every issue with a working proof-of-concept exploit, and deliver evidence-backed reports with prioritized remediation guidance.",
    tags: [
      "OSCP+",
      "CREST CRT",
      "CREST CPSA",
      "Web App",
      "Network",
      "API",
      "Mobile",
      "Cloud",
      "Free Retest",
    ],
    primaryCta: SERVICE_DETAIL_ACTIONS[0],
    secondaryCta: SERVICE_DETAIL_ACTIONS[1],
  },
  scope: {
    eyebrow: "Scope",
    titleAccent: "Test & Assess",
    boxes: [
      {
        label: "Web Applications",
        items: [
          "OWASP Top 10 and beyond",
          "Business logic flaws & privilege escalation",
          "Authentication, session, and access control",
          "API security (REST, GraphQL, gRPC, SOAP)",
          "Single-Page Application (SPA) testing",
        ],
      },
      {
        label: "Mobile Applications",
        items: [
          "iOS & Android — OWASP MASVS standard",
          "Binary reverse engineering & analysis",
          "Insecure data storage & transmission",
          "Certificate pinning bypass testing",
        ],
      },
      {
        label: "Network Infrastructure",
        items: [
          "Internal & external network penetration testing",
          "Active Directory attack paths & escalation",
          "Firewall rule review and segmentation",
          "Cloud configuration: AWS, Azure, GCP",
          "VPN, VoIP, and wireless security",
        ],
      },
      {
        label: "Source Code",
        items: [
          "Static & dynamic code analysis",
          "Insecure coding patterns & logic flaws",
          "Dependency & supply-chain risk",
          "Multi-language: Python, Java, PHP, JS, Go, C/C++",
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
        "Scoping & Reconnaissance — agree on scope, gather intelligence, map the full attack surface.",
        "Vulnerability Discovery — automated scanning combined with deep expert manual testing.",
        "Exploitation — validate every finding with a working proof-of-concept, no unconfirmed guesses.",
        "Post-Exploitation — demonstrate real business impact: data access, lateral movement, escalation.",
        "Reporting — executive summary + technical deep-dive + CVSS scores + remediation roadmap.",
        "Free Retest — verify all fixes at no additional cost after patching.",
      ],
    },
    right: {
      eyebrow: "Output",
      titleLead: "What You",
      titleAccent: "Receive",
      items: [
        "Full penetration testing report (PDF) with PoC screenshots, HTTP request/response evidence, and CVSS scoring.",
        "Executive summary for board, CISO, and compliance audiences.",
        "Prioritized remediation roadmap aligned to your tech stack and risk tolerance.",
        "Compliance mapping: ISO 27001, PCI-DSS, NIST CSF, OWASP, SOC 2 — whichever applies.",
        "Free retest engagement to confirm all vulnerabilities are remediated.",
      ],
    },
  },
  faq: [
    {
      question: "How long does a VAPT engagement take?",
      answer:
        "Typical web application tests take 3–7 business days. Network assessments and cloud reviews vary by scope. We agree on a clear timeline before starting — no surprises.",
    },
    {
      question: "Do you test production systems?",
      answer:
        "Yes, with proper scoping and change-management approval. We can also test staging environments, or use a hybrid approach with defined safe-testing windows.",
    },
    {
      question: "What compliance standards does your report address?",
      answer:
        "Our reports reference ISO 27001, PCI-DSS, NIST CSF, SOC 2, HIPAA, and OWASP Top 10 — whichever applies to your regulatory context.",
    },
    {
      question: "Do you work with international clients?",
      answer:
        "Yes. AirOverflow delivers VAPT engagements remotely and on-site for clients worldwide, in collaboration with our partners Resecurity and Antigen Security.",
    },
  ],
};
