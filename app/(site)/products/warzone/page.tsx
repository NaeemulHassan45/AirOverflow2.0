import type { Metadata } from "next";
import { CTA_WARZONE } from "@/content/cta-presets";
import { WARZONE_PAGE } from "@/content/pages/warzone";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";
import { WarzoneLiveFeed } from "@/components/sections/WarzoneLiveFeed";
import { Card } from "@/components/ui/Card";
import { DetailPageHero } from "@/components/ui/DetailPageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { InfoBox } from "@/components/ui/InfoBox";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

export const metadata: Metadata = {
  title: WARZONE_PAGE.metadata.title,
  description: WARZONE_PAGE.metadata.description,
};

const FEATURE_DELAYS: RevealDelay[] = [1, 2, 3, 1, 2, 3];
const USE_CASE_DELAYS: RevealDelay[] = [1, 2, 1, 2];

export default function WarzonePage() {
  const { hero, why, features, useCases } = WARZONE_PAGE;

  return (
    <>
      <DetailPageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: WARZONE_PAGE.breadcrumbCurrent },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.title.lead}{" "}
            <span className="accent-red">{hero.title.attack}</span>{" "}
            <span className="accent">{hero.title.defend}</span>
            <br />
            {hero.title.line2}
          </>
        }
        description={hero.description}
        actions={[...hero.actions]}
      />

      <Section>
        <ScrollReveal>
          <Eyebrow>{why.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {why.titleLead}{" "}
            <span className="accent">{why.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <div className="col-2 section-grid-medium">
          <ScrollReveal direction="left">
            <div className="info-box-column">
              {why.items.map((item) => (
                <InfoBox key={item.label} label={item.label}>
                  {item.text}
                </InfoBox>
              ))}
            </div>
          </ScrollReveal>
          <WarzoneLiveFeed />
        </div>
      </Section>

      <ScanlineDivider />

      <Section alt>
        <ScrollReveal>
          <Eyebrow>{features.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {features.titleLead}{" "}
            <span className="accent">{features.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={3} className="section-grid-medium scope-grid">
          {features.items.map((item, index) => (
            <ScrollReveal key={item.title} delay={FEATURE_DELAYS[index]}>
              <Card>
                <div className="card-title">{item.title}</div>
                <div className="card-desc">{item.description}</div>
              </Card>
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <Section>
        <ScrollReveal>
          <Eyebrow>{useCases.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {useCases.titleLead}{" "}
            <span className="accent">{useCases.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={2} className="section-grid-medium">
          {useCases.items.map((item, index) => (
            <ScrollReveal key={item.label} delay={USE_CASE_DELAYS[index]}>
              <InfoBox label={item.label}>{item.text}</InfoBox>
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <Section>
        <CtaStrip {...CTA_WARZONE} />
      </Section>
    </>
  );
}
