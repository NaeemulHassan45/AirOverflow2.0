import type { InfoBoxItem } from "@/types/content";

export const SERVICES_PAGE = {
  hero: {
    eyebrow: "What We Do",
    titleLead: "Full-Spectrum",
    titleAccent: "Cybersecurity",
    titleRest: "Services",
    description:
      "From your first exploitable weakness to a fully trained, incident-ready team — we cover every layer of your security posture, for clients worldwide.",
  },
  why: {
    eyebrow: "Why AirOverflow",
    titleLead: "Certified.",
    titleAccent: "Battle-Tested.",
    titleRest: "Global.",
    boxes: [
      {
        label: "Certifications In-House",
        text: "OSCP+, OSED, OSEP, OSWP, CREST CRT, CREST CPSA, eWPTX, eCPPT, eMAP T, CPTS (HTB), Red Team Ops I & II — every engagement is backed by genuine, hands-on certified practitioners.",
      },
      {
        label: "Track Record",
        text: "Security audits of Government of Pakistan ministries, VAPT of international telcos (Zain, Orange, Umniah) and enterprises (Warner Bros.), Pakistan Bureau of Statistics, nCERT, and more.",
      },
      {
        label: "Global Delivery",
        text: "Remote or on-site delivery across all time zones. We work with clients in Pakistan, the Middle East, and internationally — in collaboration with our partners Resecurity, TISS, and Antigen Security.",
      },
      {
        label: "Product Builders",
        text: "Builders of Vortex (AI pentest engine) and Arena (global training platform). We use our own tools in real engagements — we practice what we preach.",
      },
    ] satisfies InfoBoxItem[],
  },
} as const;
