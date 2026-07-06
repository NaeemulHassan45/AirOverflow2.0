import type { ServiceCard, ServiceHubCard } from "@/types/content";

export const HOME_SERVICES: ServiceCard[] = [
  {
    icon: "🔍",
    title: "VAPT",
    description:
      "OSCP+, CREST-certified manual penetration testing across web, network, mobile, API, and cloud. Working PoC exploits. Free retest.",
    href: "/services/vapt",
  },
  {
    icon: "🎯",
    title: "Red Teaming",
    description:
      "Full-scope adversary simulation. OSEP & Red Team Ops certified operators. Tests detection and response, not just vulnerabilities.",
    href: "/services/red-teaming",
  },
  {
    icon: "🔬",
    title: "DFIR",
    description:
      "Rapid triage, deep forensic investigation, containment, and recovery. Available globally. Chain-of-custody evidence handling.",
    href: "/services/dfir",
  },
  {
    icon: "🦠",
    title: "Malware Analysis",
    description:
      "Static, dynamic & behavioral analysis at assembly level. MITRE ATT&CK mapping, IOC extraction, and YARA rules delivered.",
    href: "/services/malware-analysis",
  },
  {
    icon: "🎓",
    title: "Training",
    description:
      "Hands-on courses for SOC teams, developers, and executives. On-site globally or online via Arena. Custom CTF events available.",
    href: "/services/training",
  },
  {
    icon: "💻",
    title: "Secure Code Review",
    description:
      "Line-by-line source code analysis uncovering injection flaws, logic errors, and insecure patterns before production.",
    href: "/services",
  },
];

export const SERVICES_HUB_CARDS: ServiceHubCard[] = [
  {
    icon: "🔍",
    title: "Vulnerability Assessment & Penetration Testing",
    description:
      "OSCP+, CREST-certified engineers manually probe your environment — web, network, mobile, API, cloud. Working PoC exploits, not scan dumps. Free retest included.",
    href: "/services/vapt",
    linkLabel: "Explore VAPT →",
    tags: ["OSCP+", "CREST", "Web App", "Network", "API", "Cloud"],
  },
  {
    icon: "🎯",
    title: "Red Teaming & Adversary Simulation",
    description:
      "Full-scope adversary simulation mapped to real threat profiles. OSEP & Red Team Ops I & II certified operators. Tests detection, response, and people — not just vulnerabilities.",
    href: "/services/red-teaming",
    linkLabel: "Explore Red Teaming →",
    tags: ["OSEP", "Red Team Ops II", "APT Simulation", "Detection Test"],
  },
  {
    icon: "🔬",
    title: "Digital Forensics & Incident Response",
    description:
      "Rapid triage, deep investigation, containment, eradication, and recovery. Disk, memory, network, cloud, and mobile forensics. Available globally with chain-of-custody handling.",
    href: "/services/dfir",
    linkLabel: "Explore DFIR →",
    tags: ["DFIR", "Memory Forensics", "Cloud IR", "Legal Ready"],
  },
  {
    icon: "🦠",
    title: "Malware Analysis & Reverse Engineering",
    description:
      "Static, dynamic & behavioral analysis at the assembly level. MITRE ATT&CK mapping, IOC extraction (hashes, IPs, domains), YARA rules, and executive summary delivered.",
    href: "/services/malware-analysis",
    linkLabel: "Explore Malware Analysis →",
    tags: ["Static Analysis", "Dynamic Analysis", "MITRE ATT&CK", "YARA Rules"],
  },
  {
    icon: "🎓",
    title: "Cybersecurity Training",
    description:
      "Hands-on programmes for developers, IT teams, SOC analysts, and executives. Delivered on-site globally or online via Arena. Custom CTF competition hosting available.",
    href: "/services/training",
    linkLabel: "Explore Training →",
    tags: ["Ethical Hacking", "DFIR Training", "CTF Events", "Cyber Awareness"],
  },
  {
    icon: "💻",
    title: "Secure Code Review",
    description:
      "Line-by-line source code analysis to uncover injection flaws, auth bypasses, logic errors, and insecure patterns before production. Multi-language support. CI/CD integration available.",
    href: "/contact",
    linkLabel: "Request Code Review →",
    tags: ["Python", "Java", "PHP", "JavaScript", "Go", "C/C++"],
    linked: false,
  },
];
