import type { CtaStripContent } from "@/types/content";
import { SITE } from "@/content/site";

export const CTA_DEFAULT: CtaStripContent = {
  eyebrow: "Get Started",
  title: "Ready to Secure Your Organization?",
  description:
    "Get a free consultation with AirOverflow's certified team. We respond within one business day, globally.",
  primary: { label: "⟶ \u00a0Talk to an Expert", href: "/contact" },
  secondary: { label: `📞 \u00a0${SITE.phone}`, href: SITE.phoneHref },
};

export const CTA_PRODUCTS: CtaStripContent = {
  ...CTA_DEFAULT,
  description:
    "Get a free consultation. We respond within one business day, globally.",
};

export const CTA_TRAINING: CtaStripContent = {
  eyebrow: "Get Started",
  title: "Request a Training Programme",
  description:
    "Tell us your team size, skill level, and training objectives — we'll build a programme around you.",
  primary: { label: "⟶ \u00a0Get in Touch", href: "/contact" },
  secondary: { label: `📞 \u00a0${SITE.phone}`, href: SITE.phoneHref },
};

export const CTA_ARENA: CtaStripContent = {
  eyebrow: "Get Started",
  title: "Get Access to Arena",
  description:
    "Contact us to discuss individual access, university licensing, enterprise deployment, or private competition hosting.",
  primary: { label: "⟶ \u00a0Get Arena Access", href: "/contact" },
  secondary: { label: `📞 \u00a0${SITE.phone}`, href: SITE.phoneHref },
};

export const CTA_SHOWDOWN: CtaStripContent = {
  eyebrow: "Get Started",
  title: "Host Your CTF on Showdown",
  description:
    "Contact us to discuss competition hosting, private deployments, and custom challenge development.",
  primary: { label: "⟶ \u00a0Plan Your Competition", href: "/contact" },
  secondary: { label: `📞 \u00a0${SITE.phone}`, href: SITE.phoneHref },
};

export const CTA_WARZONE: CtaStripContent = {
  eyebrow: "Get Started",
  title: "Run a Warzone Exercise",
  description:
    "Contact us to discuss event design, infrastructure setup, and custom scenario development.",
  primary: { label: "⟶ \u00a0Plan Your Warzone", href: "/contact" },
  secondary: { label: `📞 \u00a0${SITE.phone}`, href: SITE.phoneHref },
};

export const CTA_HUNTMEDOWN: CtaStripContent = {
  eyebrow: "Get Started",
  title: "Launch Your Bug Bounty Programme",
  description:
    "Contact us to set up your organization's programme or register as a researcher.",
  primary: { label: "⟶ \u00a0Get Started", href: "/contact" },
  secondary: { label: `📞 \u00a0${SITE.phone}`, href: SITE.phoneHref },
};

export const CTA_VORTEX: CtaStripContent = {
  eyebrow: "Get Started",
  title: "Run Your First Autonomous Pentest",
  description:
    "See what an hour finds — real exploits, real remediation, zero humans in the loop.",
  primary: { label: "⟶ \u00a0Start with Vortex", href: "/contact" },
  secondary: { label: `📞 \u00a0${SITE.phone}`, href: SITE.phoneHref },
};
