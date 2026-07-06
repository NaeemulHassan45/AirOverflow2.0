import type { Metadata } from "next";
import { CTA_SHOWDOWN } from "@/content/cta-presets";
import { SHOWDOWN_PAGE } from "@/content/pages/showdown";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";
import { Card } from "@/components/ui/Card";
import { DetailPageHero } from "@/components/ui/DetailPageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { IconCard } from "@/components/ui/IconCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

export const metadata: Metadata = {
  title: SHOWDOWN_PAGE.metadata.title,
  description: SHOWDOWN_PAGE.metadata.description,
};

const FEATURE_DELAYS: RevealDelay[] = [1, 2, 3, 1, 2, 3];
const TRACK_DELAYS: RevealDelay[] = [1, 2, 1, 2];

export default function ShowdownPage() {
  const { hero, features, trackRecord } = SHOWDOWN_PAGE;

  return (
    <>
      <DetailPageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: SHOWDOWN_PAGE.breadcrumbCurrent },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.title.lead}
            <br />
            <span className="accent">{hero.title.accent}</span>
          </>
        }
        description={hero.description}
        actions={[...hero.actions]}
      />

      <Section>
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
              <IconCard
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <ScanlineDivider />

      <Section alt>
        <ScrollReveal>
          <Eyebrow>{trackRecord.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {trackRecord.titleLead}{" "}
            <span className="accent">{trackRecord.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={2} className="section-grid-medium">
          {trackRecord.items.map((item, index) => (
            <ScrollReveal key={item.title} delay={TRACK_DELAYS[index]}>
              <Card>
                <div className="card-title">{item.title}</div>
                <div className="card-desc">{item.description}</div>
              </Card>
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <Section>
        <CtaStrip {...CTA_SHOWDOWN} />
      </Section>
    </>
  );
}
