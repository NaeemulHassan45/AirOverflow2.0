import type { ServicePageContent } from "@/types/content";
import { SERVICE_DETAIL_ACTIONS } from "@/content/service-detail-shared";

export const DFIR_PAGE: ServicePageContent = {
  metadata: {
    title: "Digital Forensics & Incident Response",
    description:
      "AirOverflow's DFIR team provides immediate triage, deep forensic investigation, and fast-tracked recovery to minimize damage, preserve evidence, and restore operations — for clients anywhere in the world.",
  },
  breadcrumbCurrent: "DFIR",
  hero: {
    eyebrow: "Service",
    title: "🔬 Digital Forensics & Incident Response",
    subtitle: "When Every Minute Counts — Expert DFIR, Globally",
    description:
      "AirOverflow's DFIR team provides immediate triage, deep forensic investigation, and fast-tracked recovery to minimize damage, preserve evidence, and restore operations — for clients anywhere in the world.",
    tags: [
      "Memory Forensics",
      "Disk Forensics",
      "Network Analysis",
      "Cloud IR",
      "Mobile Forensics",
      "Legal Ready",
      "Chain of Custody",
      "Threat Hunting",
    ],
    primaryCta: SERVICE_DETAIL_ACTIONS[0],
    secondaryCta: SERVICE_DETAIL_ACTIONS[1],
  },
  scope: {
    eyebrow: "Scope",
    titleAccent: "Test & Assess",
    boxes: [
      {
        label: "Digital Forensics",
        items: [
          "Disk and memory forensics (Windows, Linux, macOS)",
          "Network traffic analysis and log correlation",
          "Email header and phishing artifact analysis",
          "Cloud forensics (AWS, Azure, Microsoft 365)",
          "Mobile device forensics (iOS & Android)",
          "Chain-of-custody evidence for legal proceedings",
        ],
      },
      {
        label: "Incident Response",
        items: [
          "Rapid triage and scope determination",
          "Threat actor TTP mapping and attribution",
          "Containment without destroying evidence",
          "Eradication of malware and attacker persistence",
          "Recovery and integrity validation",
          "Post-incident review and root cause analysis",
        ],
      },
      {
        label: "Threat Hunting",
        items: [
          "Hypothesis-driven hunting based on confirmed TTPs",
          "IOC-based sweep across endpoint and network logs",
          "SIEM rule development for detected techniques",
          "Retrospective investigation of historical data",
        ],
      },
      {
        label: "Defensive Advisory",
        items: [
          "Post-incident SIEM rule tuning",
          "EDR deployment and configuration review",
          "Log management and retention strategy",
          "Security architecture hardening guidance",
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
        "Preparation — retainer setup, playbook development, and tabletop exercises.",
        "Detection & Triage — rapid scope determination, affected system identification, TTP mapping.",
        "Containment — isolate compromised systems without destroying forensic evidence.",
        "Eradication — remove malware, close backdoors, revoke compromised credentials.",
        "Recovery — restore operations securely and validate integrity of rebuilt systems.",
        "Post-Incident Review — lessons-learned report, timeline reconstruction, legal documentation.",
      ],
    },
    right: {
      eyebrow: "Output",
      titleLead: "What You",
      titleAccent: "Receive",
      items: [
        "Full forensic investigation report with evidence, timeline reconstruction, and attacker TTP analysis.",
        "Executive summary for management, legal, and regulatory audiences.",
        "Chain-of-custody evidence package suitable for legal and regulatory proceedings.",
        "Remediation roadmap — specific hardening actions to prevent recurrence.",
        "Threat hunting package — IOCs, YARA rules, and SIEM detection rules from the incident.",
      ],
    },
  },
  faq: [
    {
      question: "How quickly can you respond to an active incident?",
      answer:
        "Contact us immediately. For retainer clients we guarantee response within agreed SLAs. For non-retainer urgent incidents, contact us by phone — +92 347 005 0030 — and we will mobilize as quickly as possible.",
    },
    {
      question: "Can you handle cloud-native incidents?",
      answer:
        "Yes. We handle AWS, Azure, GCP, and Microsoft 365 forensics. Cloud incidents often require different evidence collection approaches — our team is experienced with cloud-native logging and forensics.",
    },
    {
      question: "Do you work with legal teams and regulators?",
      answer:
        "Yes. Our evidence handling follows chain-of-custody procedures and we can support legal teams with evidence packages and expert testimony where required.",
    },
    {
      question: "What is a DFIR retainer?",
      answer:
        "A retainer provides pre-agreed access, tooling, and guaranteed SLA response times. Retainer clients receive priority response, reduced rates, and regular readiness assessments.",
    },
  ],
};
