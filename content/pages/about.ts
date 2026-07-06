import type { InfoBoxItem } from "@/types/content";

export const ABOUT_PAGE = {
  hero: {
    eyebrow: "Who We Are",
    titleLead: "Engineering the Future of",
    titleAccent: "Cybersecurity",
    titleRest: "— Globally",
    description:
      "AirOverflow was built on a single conviction: the world deserves a cybersecurity practice that combines the highest technical certifications with genuine field expertise and a commitment to building the next generation of cyber defenders.",
  },
  mission: {
    eyebrow: "Mission & Vision",
    titleLead: "What",
    titleAccent: "Drives Us",
    boxes: [
      {
        label: "Our Mission",
        text: "To help organizations stay secure against evolving cyber threats through expert security services, practical training, and real-world expertise. We identify weaknesses, strengthen defenses, and build lasting security capability through actionable solutions.",
      },
      {
        label: "Our Vision",
        text: "To build a stronger, more resilient global cybersecurity ecosystem — advancing security expertise, developing the next generation of cyber defenders, and promoting practical, hands-on approaches at every scale.",
      },
      {
        label: "Our Reach",
        text: "Pakistan · Middle East · International. Remote and on-site delivery across all time zones, in collaboration with our global partners Resecurity, TISS, and Antigen Security.",
      },
    ] satisfies InfoBoxItem[],
  },
  certifications: {
    eyebrow: "Certifications",
    titleLead: "Certified at the",
    titleAccent: "Highest Level",
    intro:
      "Every AirOverflow engagement is backed by practitioners holding the industry's most demanding, hands-on certifications — not paper exams.",
  },
  services: {
    eyebrow: "Our Services",
    titleLead: "What We",
    titleAccent: "Do",
    cards: [
      {
        icon: "🔍",
        title: "VAPT",
        description:
          "Manual penetration testing across web, network, mobile, API and cloud.",
        href: "/services/vapt",
      },
      {
        icon: "🎯",
        title: "Red Teaming",
        description:
          "Full adversary simulation testing detection, response, and people.",
        href: "/services/red-teaming",
      },
      {
        icon: "🔬",
        title: "DFIR",
        description:
          "Forensic investigation and incident response for global clients.",
        href: "/services/dfir",
      },
      {
        icon: "🦠",
        title: "Malware Analysis",
        description:
          "Assembly-level reverse engineering with MITRE ATT&CK mapping.",
        href: "/services/malware-analysis",
      },
      {
        icon: "🎓",
        title: "Training",
        description:
          "Hands-on cybersecurity education globally, via Arena or on-site.",
        href: "/services/training",
      },
      {
        icon: "🔒",
        title: "Secure Code Review",
        description:
          "Source code analysis before vulnerabilities reach production.",
        href: "/services",
      },
    ],
  },
  community: {
    eyebrow: "Community",
    titleLead: "Building",
    titleAccent: "Cyber Defenders",
    description:
      "AirOverflow has been a proactive force in cybersecurity education since our founding. We developed specialized CTF challenges, conducted training in ethical hacking, malware analysis, and cyber awareness, and have been deeply involved in building Pakistan's cybersecurity community.",
    boxes: [
      {
        label: "Pakistan Cybersecurity Challenge (PCC)",
        text: "AirOverflow organized the Pakistan Cybersecurity Challenge in collaboration with NCCS across 2022, 2023, 2024, and 2025 — one of Pakistan's most prominent national cybersecurity competitions covering CTF, ethical hacking, penetration testing, and more.",
      },
      {
        label: "University Collaboration — AUCSS",
        text: "Regular workshops for Air University students in collaboration with the Air University Cyber Security Society (AUCSS), covering Linux, Digital Forensics, Web App Exploitation, and Password Cracking.",
      },
      {
        label: "Government Training — nCERT",
        text: "Penetration Testing workshops for Government of Pakistan officials held at the National Computer Emergency Response Team (nCERT), building practical cyber capability within government.",
      },
      {
        label: "Defense Sector",
        text: "Heap Exploitation & Prototype Pollution workshops for security professionals at Pakistan's Tri-Services CTF, contributing directly to national cyber defense capability.",
      },
    ] satisfies InfoBoxItem[],
  },
} as const;
