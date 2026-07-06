import type { TrainingProgramme, TrainingTrackRecord } from "@/types/content";

export const TRAINING_PAGE = {
  hero: {
    eyebrow: "Build Capability",
    titleLead: "Cybersecurity",
    titleAccent: "Training",
    description:
      "Hands-on programmes delivered by certified practitioners who operate in the field every day — on-site globally or online via Arena.",
    actions: [
      {
        label: "⟶ \u00a0Request a Programme",
        href: "/contact",
        variant: "primary" as const,
      },
      {
        label: "Explore Arena Platform",
        href: "/products/arena",
        variant: "outline" as const,
      },
    ],
  },
  programmes: {
    eyebrow: "Programmes",
    titleLead: "What We",
    titleAccent: "Teach",
    items: [
      {
        icon: "⚔️",
        title: "Ethical Hacking & Penetration Testing",
        description:
          "From web application attacks to Active Directory exploitation and post-exploitation techniques. Lab environments included. Suitable for aspiring professionals and IT teams at all levels.",
        tags: ["Beginner → Advanced", "Lab Included", "OWASP", "AD Attacks"],
      },
      {
        icon: "🔬",
        title: "Malware Analysis & Reverse Engineering",
        description:
          "Static and dynamic analysis techniques, assembly fundamentals, unpacking, and IOC extraction. Controlled real-world malware samples in fully isolated lab environments.",
        tags: [
          "Assembly",
          "Static Analysis",
          "Dynamic Analysis",
          "IOC Extraction",
        ],
      },
      {
        icon: "🛡️",
        title: "Digital Forensics & Incident Response",
        description:
          "Evidence acquisition, disk and memory forensics, network log correlation, and incident timeline reconstruction for SOC analysts and IT security teams.",
        tags: [
          "Memory Forensics",
          "Log Analysis",
          "SOC Analyst",
          "IR Playbook",
        ],
      },
      {
        icon: "🏁",
        title: "CTF Workshops & Competitions",
        description:
          "Custom Capture-the-Flag events for universities, corporates, and government agencies — hosted on our Showdown platform with full analytics and post-event skill reports.",
        tags: [
          "Showdown Platform",
          "University",
          "Corporate",
          "Government",
        ],
      },
      {
        icon: "🔒",
        title: "Cyber Awareness for Organizations",
        description:
          "Non-technical phishing defense, social engineering awareness, and secure behavior — tailored for executive, finance, HR, legal, and operational teams. Standalone or ongoing programme.",
        tags: [
          "Non-Technical",
          "Executive",
          "Phishing Defense",
          "Social Engineering",
        ],
      },
      {
        icon: "🌐",
        title: "Web Application Security",
        description:
          "Deep-dive into OWASP Top 10, business logic exploitation, API security testing, and authentication vulnerabilities. Developers, QA engineers, and security engineers welcome.",
        tags: ["OWASP Top 10", "API Security", "Developers", "Hands-on Labs"],
      },
    ] satisfies TrainingProgramme[],
  },
  delivery: {
    eyebrow: "Delivery",
    titleLead: "How We",
    titleAccent: "Deliver",
    boxes: [
      {
        label: "On-Site / Corporate",
        text: "Full-day or multi-day workshops at your location, globally. Content tailored to your tech stack and threat model. Post-training assessment report for management. Available for teams of 5 to 500+.",
      },
      {
        label: "Online via Arena Platform",
        text: "Self-paced or instructor-led courses on the global Arena platform. 10+ structured courses, 500+ challenges. Progress tracking, leaderboards, and certification. Accessible from any country, 24/7.",
      },
    ],
  },
  trackRecord: {
    eyebrow: "Track Record",
    titleLead: "Delivered",
    titleAccent: "For",
    items: [
      {
        title: "Air University Students",
        description:
          "Cybersecurity workshops in collaboration with the Air University Cyber Security Society (AUCSS). Topics: Linux, Digital Forensics, Web App Exploitation.",
      },
      {
        title: "Government Officials — nCERT",
        description:
          "Penetration Testing workshop for Government of Pakistan officials held at the National Computer Emergency Response Team (nCERT).",
      },
      {
        title: "Defense Professionals — Tri-Services CTF",
        description:
          "Heap Exploitation & Prototype Pollution workshop for security professionals at the Pakistan Tri-Services Capture the Flag competition.",
      },
      {
        title: "PCC 2022–2025 Participants",
        description:
          "Training and competition content delivered to thousands of participants across Pakistan Cybersecurity Challenge (PCC) 2022, 2023, 2024, and 2025.",
      },
      {
        title: "UCP Takra 2025",
        description:
          "CTF competition and training event organized for University of Central Punjab in 2025.",
      },
      {
        title: "AirOverflow Intl' CTF 2024",
        description:
          "International open CTF competition hosted on Showdown platform, drawing participants from across the globe.",
      },
    ] satisfies TrainingTrackRecord[],
  },
} as const;
