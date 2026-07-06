import type { ClientGroup, Partner } from "@/types/content";

export const STRATEGIC_PARTNERS: Partner[] = [
  {
    name: "Resecurity",
    role: "Strategic Partner · USA",
    description:
      "Global leader in cybersecurity and threat intelligence, protecting Fortune 500 corporations and governments worldwide. Founded in 2016, recognized as one of the world's most innovative cybersecurity companies. AirOverflow partners with Resecurity on international VAPT engagements including Zain, Orange, Umniah, and Warner Bros.",
    tags: [
      "Threat Intelligence",
      "VAPT",
      "Fortune 500",
      "Los Angeles, CA",
    ],
  },
  {
    name: "Trillium Information Security Systems (TISS)",
    role: "Regional Partner · Pakistan & Canada",
    description:
      "One of Pakistan's most established cybersecurity firms with nearly two decades of experience, delivering adaptive, intelligence-driven defenses across financial services, telecommunications, and the public sector in Pakistan and Canada. Recently strengthened by a collaboration with Andersen Consulting.",
    tags: ["Pakistan", "Canada", "Enterprise Security", "GRC", "SOC"],
  },
  {
    name: "Antigen Security",
    role: "DFIR Partner · USA",
    description:
      "US-based cyber risk management and DFIR firm founded in 2020 specializing in incident response, recovery engineering, managed detection & response, and cyber insurance outcomes for organizations of all sizes. A Microsoft Top 150 Managed Partner. AirOverflow collaborates with Antigen on cross-border incident response engagements.",
    tags: ["DFIR", "MDR", "Cyber Insurance", "Flint, MI"],
  },
];

export const CLIENT_GROUPS: ClientGroup[] = [
  {
    title: "Government & Public Sector",
    titleVariant: "cyan",
    clients: [
      {
        title: "Planning Commission of Pakistan",
        description:
          "Financial and public policy development institution under the Government of Pakistan's Ministry of Planning, Development & Special Initiatives.",
      },
      {
        title: "National Centre for Cyber Security (NCCS)",
        description:
          "Pakistan's national cybersecurity centre. AirOverflow collaborated with NCCS on security audits of Government of Pakistan ministries and the Pakistan Cybersecurity Challenge (PCC 2022–2025).",
      },
      {
        title: "Pakistan Bureau of Statistics",
        description:
          "Government of Pakistan statistical agency. AirOverflow performed penetration testing and security audit of PBS infrastructure and data systems.",
      },
      {
        title: "National Computer Emergency Response Team (nCERT)",
        description:
          "AirOverflow conducted penetration testing workshops for government officials at nCERT and provided ongoing security advisory.",
      },
      {
        title: "Air University, Islamabad",
        description:
          "Regular cybersecurity workshops in collaboration with the Air University Cyber Security Society (AUCSS) covering Linux, Digital Forensics, and Web App Exploitation.",
      },
    ],
  },
  {
    title: "Enterprise & International",
    titleVariant: "purple",
    clients: [
      {
        title: "Zain Telecom",
        description:
          "Major Middle Eastern telecommunications operator. VAPT engagement delivered in collaboration with Resecurity.",
      },
      {
        title: "Orange",
        description:
          "International telecommunications company. Security assessment delivered in collaboration with Resecurity.",
      },
      {
        title: "Umniah",
        description:
          "Jordanian telecommunications provider. VAPT engagement delivered in collaboration with Resecurity.",
      },
      {
        title: "Warner Bros.",
        description:
          "International media and entertainment company. Security assessment delivered in collaboration with Resecurity.",
      },
      {
        title: "Blau Welt Solutions",
        description:
          "AirOverflow developed an exceptional automated security tool and provided cybersecurity consulting for Blau Welt Solutions, significantly optimizing their business processes.",
      },
    ],
  },
];
