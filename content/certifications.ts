export const CERTIFICATIONS = [
  "OSCP+",
  "OSED",
  "OSEP",
  "OSWP",
  "CREST CRT",
  "CREST CPSA",
  "eWPTX",
  "eCPPT",
  "eMAP T",
  "CPTS (HTB)",
  "Red Team Ops I",
  "Red Team Ops II",
] as const;

export const CERTIFICATIONS_CALLOUT = {
  label: "What Makes These Different",
  text: "OSCP, OSED, and OSEP require fully hands-on, 24-hour exams against live, defended targets. CREST requires demonstrated proficiency reviewed by experienced practitioners. Red Team Ops I & II are scenario-based exercises against real infrastructure. These are not multiple-choice certifications.",
} as const;
