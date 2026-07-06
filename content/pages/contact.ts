export const CONTACT_FORM_OPTIONS = [
  "VAPT",
  "Red Teaming",
  "DFIR",
  "Malware Analysis",
  "Cybersecurity Training",
  "Secure Code Review",
  "Vortex — AI Pentest",
  "Arena Platform",
  "Showdown / Warzone",
  "HuntMeDown Bug Bounty",
  "General Enquiry",
] as const;

export const CONTACT_PAGE = {
  hero: {
    eyebrow: "Get in Touch",
    titleLead: "Let's Talk",
    titleAccent: "Security",
    description:
      "Whether you need a penetration test, incident response, training for your global team, a demo of Vortex's autonomous AI testing, or a private Arena deployment — we respond within one business day.",
  },
  direct: {
    eyebrow: "Direct Contact",
    titleLead: "Reach",
    titleAccent: "Our Team",
  },
  form: {
    eyebrow: "Enquiry Form",
    titleLead: "Send Us a",
    titleAccent: "Message",
    note: "We respond within 1 business day · Global clients welcome",
  },
  expectations: {
    eyebrow: "Response Time",
    titleLead: "What to",
    titleAccent: "Expect",
    items: [
      {
        label: "General Enquiries",
        text: "We respond to all email and form enquiries within one business day. For complex scoping or pricing questions, we may request a brief call to understand your requirements.",
      },
      {
        label: "Urgent Incident Response",
        text: "For active security incidents, call us directly at +92 347 005 0030. We will mobilize as quickly as possible. Retainer clients receive priority response within agreed SLAs.",
      },
      {
        label: "Product Demos",
        text: "Request a live demo of Vortex or Arena. We will schedule a session tailored to your use case — showing the platform against a real target or walking through Arena's training modules.",
      },
    ],
  },
} as const;
