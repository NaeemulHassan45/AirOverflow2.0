import type { Metadata } from "next";
import { CTA_HUNTMEDOWN } from "@/content/cta-presets";
import { HUNTMEDOWN_PAGE } from "@/content/pages/huntmedown";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";
import { Button } from "@/components/ui/Button";
import { DetailPageHero } from "@/components/ui/DetailPageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FeatureList } from "@/components/ui/FeatureList";
import { Grid } from "@/components/ui/Grid";
import { InfoBox } from "@/components/ui/InfoBox";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

export const metadata: Metadata = {
  title: HUNTMEDOWN_PAGE.metadata.title,
  description: HUNTMEDOWN_PAGE.metadata.description,
};

const WHY_DELAYS: RevealDelay[] = [1, 2, 3];

export default function HuntMeDownPage() {
  const { hero, organizations, researchers, whyBugBounty } = HUNTMEDOWN_PAGE;

  return (
    <>
      <DetailPageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: HUNTMEDOWN_PAGE.breadcrumbCurrent },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.title.lead}
            <br />
            <span className="accent">{hero.title.accent}</span> {hero.title.line2}
          </>
        }
        description={hero.description}
        actions={[...hero.actions]}
      />

      <Section>
        <div className="col-2">
          <ScrollReveal direction="left">
            <Eyebrow>{organizations.eyebrow}</Eyebrow>
            <SectionTitle>
              {organizations.titleLead}
              <br />
              <span className="accent">{organizations.titleAccent}</span>
            </SectionTitle>
            <FeatureList items={organizations.features} className="feature-list--spaced" />
            <Button
              variant={organizations.cta.variant}
              href={organizations.cta.href}
              className="huntmedown-cta"
            >
              {organizations.cta.label}
            </Button>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={2}>
            <Eyebrow>{researchers.eyebrow}</Eyebrow>
            <SectionTitle>
              {researchers.titleLead}
              <br />
              <span className="accent">{researchers.titleAccent}</span>
            </SectionTitle>
            <FeatureList items={researchers.features} className="feature-list--spaced" />
            <Button
              variant={researchers.cta.variant}
              href={researchers.cta.href}
              className="huntmedown-cta"
            >
              {researchers.cta.label}
            </Button>
          </ScrollReveal>
        </div>
      </Section>

      <ScanlineDivider />

      <Section alt>
        <ScrollReveal>
          <Eyebrow>{whyBugBounty.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {whyBugBounty.titleLead}{" "}
            <span className="accent">{whyBugBounty.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={3} className="section-grid-medium scope-grid">
          {whyBugBounty.items.map((item, index) => (
            <ScrollReveal key={item.label} delay={WHY_DELAYS[index]}>
              <InfoBox label={item.label}>{item.text}</InfoBox>
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <Section>
        <CtaStrip {...CTA_HUNTMEDOWN} />
      </Section>
    </>
  );
}
