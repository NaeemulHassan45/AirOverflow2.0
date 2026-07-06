import type { PortfolioItem } from "@/types/content";

export const PORTFOLIO_ASSESSMENTS: PortfolioItem[] = [
  {
    title: "Pakistan Bureau of Statistics",
    description:
      "Penetration testing and security audit of the national statistical agency's infrastructure and data systems — a critical government institution handling sensitive national data.",
    tags: [{ label: "Government · VAPT", variant: "cyan" }],
  },
  {
    title: "Government of Pakistan Ministries",
    description:
      "Security audits of Government of Pakistan ministries in collaboration with the National Centre for Cyber Security (NCCS). Comprehensive reports presented for governmental evaluation.",
    tags: [{ label: "Government · Security Audit", variant: "cyan" }],
  },
  {
    title: "Planning Commission of Pakistan",
    description:
      "Security engagement with Pakistan's premier public policy and economic planning institution, under the Ministry of Planning, Development & Special Initiatives.",
    tags: [{ label: "Government · Advisory", variant: "cyan" }],
  },
  {
    title: "Zain · Orange · Umniah · Warner Bros.",
    description:
      "VAPT engagements for major international telcos and entertainment companies delivered in collaboration with Resecurity (USA), a global leader in cybersecurity and threat intelligence.",
    tags: [{ label: "International · VAPT" }],
  },
];

export const PORTFOLIO_COMPETITIONS: PortfolioItem[] = [
  {
    title: "Pakistan Cybersecurity Challenge (PCC)",
    description:
      "Pakistan's premier national cybersecurity competition — organized by AirOverflow in collaboration with the National Centre for Cyber Security (NCCS). Four consecutive years. CTF challenges spanning ethical hacking, penetration testing, reverse engineering, malware analysis, and more.",
    tags: [{ label: "National · Annual · 2022–2025", variant: "red" }],
  },
  {
    title: "AirOverflow International CTF 2024",
    description:
      "International open CTF competition hosted on the Showdown platform, drawing participants from across the globe. Multi-category challenges with a global competitive leaderboard.",
    tags: [{ label: "International · Open · 2024" }],
  },
  {
    title: "UCP Takra 2025",
    description:
      "CTF competition and training event organized for University of Central Punjab participants in 2025.",
    tags: [{ label: "University · 2025" }],
  },
  {
    title: "Cyber Siege CTF 2024",
    description:
      "Competitive CTF event organized in 2024 for security professionals and students across Pakistan.",
    tags: [{ label: "2024" }],
  },
];

export const PORTFOLIO_TRAINING: PortfolioItem[] = [
  {
    title: "Tri-Services CTF Workshop",
    description:
      "Heap Exploitation & Prototype Pollution workshop delivered for security professionals at Pakistan's Tri-Services Capture the Flag competition.",
    tags: [{ label: "Defense · Professionals", variant: "cyan" }],
  },
  {
    title: "Government Officials Training",
    description:
      "Penetration Testing workshop for Government of Pakistan officials held at the National Computer Emergency Response Team (nCERT).",
    tags: [{ label: "Government · nCERT", variant: "cyan" }],
  },
  {
    title: "Air University Workshops",
    description:
      "Cybersecurity workshops for Air University students in collaboration with the Air University Cyber Security Society (AUCSS): Linux, Digital Forensics, Web App Exploitation, Password Cracking.",
    tags: [{ label: "University · AUCSS" }],
  },
];
