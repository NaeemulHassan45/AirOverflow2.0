import type { Metadata } from "next";
import { CTA_ARENA } from "@/content/cta-presets";
import { ARENA_PAGE } from "@/content/pages/arena";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";
import { DetailPageHero } from "@/components/ui/DetailPageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { IconCard } from "@/components/ui/IconCard";
import { InfoBox } from "@/components/ui/InfoBox";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StatCard } from "@/components/ui/StatCard";
import type { RevealDelay } from "@/types/content";

export const metadata: Metadata = {
  title: ARENA_PAGE.metadata.title,
  description: ARENA_PAGE.metadata.description,
};

const FEATURE_DELAYS: RevealDelay[] = [1, 2, 1, 2, 1, 2];
const AUDIENCE_DELAYS: RevealDelay[] = [1, 2, 3, 1, 2, 3];

export default function ArenaPage() {
  const { hero, stats, features, audience } = ARENA_PAGE;

  return (
    <>
      <DetailPageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: ARENA_PAGE.breadcrumbCurrent },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.title.lead}{" "}
            <span className="accent">{hero.title.accent}</span>
            <br />
            {hero.title.line2}
          </>
        }
        description={hero.description}
        actions={[...hero.actions]}
      />

      <Section>
        <Grid cols={4} className="product-stats-row">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              count={stat.count}
              suffix={stat.suffix}
              label={stat.label}
              sub={stat.sub}
              delay={(index + 1) as RevealDelay}
            />
          ))}
        </Grid>

        <ScrollReveal>
          <Eyebrow>{features.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {features.titleLead}{" "}
            <span className="accent">{features.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={2} className="section-grid-medium">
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
          <Eyebrow>{audience.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {audience.titleLead}{" "}
            <span className="accent">{audience.titleAccent}</span>{" "}
            {audience.titleRest}
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={3} className="section-grid-medium scope-grid">
          {audience.items.map((item, index) => (
            <ScrollReveal key={item.label} delay={AUDIENCE_DELAYS[index]}>
              <InfoBox label={item.label}>{item.text}</InfoBox>
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <Section>
        <CtaStrip {...CTA_ARENA} />
      </Section>
    </>
  );
}
