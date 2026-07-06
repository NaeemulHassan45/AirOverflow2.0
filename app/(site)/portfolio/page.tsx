import type { Metadata } from "next";
import { CTA_PRODUCTS } from "@/content/cta-presets";
import { PORTFOLIO_PAGE } from "@/content/pages/portfolio";
import {
  PORTFOLIO_ASSESSMENTS,
  PORTFOLIO_COMPETITIONS,
  PORTFOLIO_TRAINING,
} from "@/content/portfolio";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGridSection } from "@/components/sections/PortfolioGridSection";
import { PortfolioTestimonialsSection } from "@/components/sections/PortfolioTestimonialsSection";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";

export const metadata: Metadata = {
  title: "Portfolio — Case Studies & Track Record",
  description:
    "AirOverflow's cybersecurity portfolio: government VAPT, ministry security audits, international enterprise assessments, national CTF competitions, and training workshops.",
};

export default function PortfolioPage() {
  const { hero, assessments, competitions, training } = PORTFOLIO_PAGE;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleLead}{" "}
            <span className="accent">{hero.titleAccent}</span>
          </>
        }
        description={hero.description}
      />

      <PortfolioGridSection
        {...assessments}
        items={PORTFOLIO_ASSESSMENTS}
        cols={2}
        gridClassName="grid-2--loose"
        delays={[1, 2, 1, 2]}
      />

      <ScanlineDivider />

      <PortfolioGridSection
        {...competitions}
        alt
        items={PORTFOLIO_COMPETITIONS}
        cols={2}
        gridClassName="grid-2--loose"
        delays={[1, 2, 1, 2]}
      />

      <PortfolioGridSection
        {...training}
        items={PORTFOLIO_TRAINING}
        cols={3}
        gridClassName="grid-3--training"
        delays={[1, 2, 3]}
      />

      <PortfolioTestimonialsSection />

      <Section>
        <CtaStrip {...CTA_PRODUCTS} />
      </Section>
    </>
  );
}
