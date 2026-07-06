export interface NavLink {
  label: string;
  href: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface ServiceHubCard {
  icon: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  tags: string[];
  linked?: boolean;
}

export interface InfoBoxItem {
  label: string;
  text: string;
}

export interface ProductTag {
  label: string;
  variant?: "default" | "cyan" | "red";
}

export interface ProductCard {
  title: string;
  description: string;
  href: string;
  tags?: ProductTag[];
  featured?: boolean;
  placeholder?: boolean;
}

export interface ProductHubCard {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  tags: ProductTag[];
  layout: "featured" | "standard";
  features?: string[];
  terminalTitle?: string;
  stats?: { value: string; label: string }[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface Partner {
  name: string;
  role: string;
  description: string;
  tags: string[];
}

export interface ClientItem {
  title: string;
  description: string;
}

export interface ClientGroup {
  title: string;
  titleVariant: "cyan" | "purple";
  clients: ClientItem[];
}

export interface PortfolioItem {
  title: string;
  description: string;
  tags: ProductTag[];
}

export interface StatItem {
  count?: number;
  suffix?: string;
  prefix?: string;
  staticDisplay?: string;
  label: string;
  sub?: string;
}

export interface CtaAction {
  label: string;
  href: string;
}

export interface PageHeroAction extends CtaAction {
  variant: "primary" | "outline";
}

export interface TrainingProgramme {
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface TrainingTrackRecord {
  title: string;
  description: string;
}

export interface CtaStripContent {
  eyebrow?: string;
  title: string;
  description: string;
  primary: CtaAction;
  secondary?: CtaAction;
}

export type TerminalLine =
  | { cmd: string; prompt?: string }
  | { type?: "out" | "ok" | "warn" | "err" | "cyan"; text: string; delay?: number };

export type RevealDelay = 1 | 2 | 3 | 4 | 5;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ScopeBox {
  label: string;
  items: string[];
}

export interface ProcessColumn {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  items: string[];
}

export interface ServicePageContent {
  metadata: { title: string; description: string };
  breadcrumbCurrent: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    primaryCta: PageHeroAction;
    secondaryCta: PageHeroAction;
  };
  scope: {
    eyebrow: string;
    titleAccent: string;
    boxes: ScopeBox[];
  };
  process: {
    left: ProcessColumn;
    right: ProcessColumn;
  };
  faq: FaqItem[];
}

export interface FeatureCardItem {
  icon?: string;
  title: string;
  description: string;
  tags?: ProductTag[];
  featured?: boolean;
  highlight?: boolean;
}

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingTier {
  badge?: string;
  tier: string;
  tierColor?: "muted" | "purple" | "cyan";
  price: string;
  period: string;
  description: string;
  features: PricingFeature[];
  cta: PageHeroAction;
  featured?: boolean;
  priceColor?: "purple";
}

export interface StepItem {
  num: string;
  title: string;
  description: string;
}
