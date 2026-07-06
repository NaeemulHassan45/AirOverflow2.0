import { CTA_VORTEX } from "@/content/cta-presets";
import { VORTEX_PAGE } from "@/content/pages/vortex";
import { VORTEX_PAGE_TERMINAL } from "@/content/terminal-scripts/vortex-page";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";
import { ComplianceGrid } from "@/components/ui/ComplianceGrid";
import { DetailPageHero } from "@/components/ui/DetailPageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqSection } from "@/components/ui/FaqSection";
import { Grid } from "@/components/ui/Grid";
import { IconCard } from "@/components/ui/IconCard";
import { InfoBox } from "@/components/ui/InfoBox";
import { PricingCard } from "@/components/ui/PricingCard";
import { SectionSub } from "@/components/ui/SectionSub";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StaticStatCard } from "@/components/ui/StaticStatCard";
import { StepsFlow } from "@/components/ui/StepsFlow";
import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";
import { Terminal } from "@/components/ui/Terminal";
import { cn } from "@/lib/cn";
import type { RevealDelay } from "@/types/content";

const ENGAGEMENT_DELAYS: RevealDelay[] = [1, 2, 1, 2];
const MODULE_DELAYS: RevealDelay[] = [1, 2, 3, 1, 2, 3];

export function VortexProductPage() {
  const {
    hero,
    problem,
    benchmark,
    engagementDepths,
    platformModules,
    compliance,
    pricing,
    steps,
    faq,
    breadcrumbCurrent,
  } = VORTEX_PAGE;

  return (
    <>
      <DetailPageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: breadcrumbCurrent },
        ]}
        badge={hero.badge}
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

      <Section alt>
        <div className="col-2">
          <ScrollReveal direction="left">
            <Eyebrow>{problem.eyebrow}</Eyebrow>
            <SectionTitle>
              {problem.titleLead}{" "}
              <span className="accent">{problem.titleAccent}</span>
            </SectionTitle>
            <div className="info-box-stack">
              {problem.items.map((item) => (
                <InfoBox key={item.label} label={item.label}>
                  {item.text}
                </InfoBox>
              ))}
              <div className="vortex-callout">
                <p>
                  {problem.callout.before}
                  <strong>{problem.callout.emphasis}</strong>
                  {problem.callout.middle}
                  <span className="vortex-callout-accent">
                    {problem.callout.accent}
                  </span>
                </p>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={2}>
            <Terminal
              title="vortex@airoverflow — live engagement"
              lines={VORTEX_PAGE_TERMINAL}
              loop
              minHeight={320}
            />
          </ScrollReveal>
        </div>
      </Section>

      <Section>
        <ScrollReveal>
          <Eyebrow>{benchmark.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {benchmark.titleLead}{" "}
            <span className="accent">{benchmark.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={4} className="section-grid-medium">
          {benchmark.stats.map((stat, index) => (
            <StaticStatCard
              key={stat.label}
              className="stat-num--success"
              delay={(index + 1) as RevealDelay}
              label={stat.label}
              sub={stat.sub}
              display={
                <>
                  {stat.main}
                  {stat.unit ? (
                    <span style={{ fontSize: stat.unitSize }}>{stat.unit}</span>
                  ) : null}
                </>
              }
            />
          ))}
        </Grid>
        <ScrollReveal>
          <div className="benchmark-methodology">
            <InfoBox label={benchmark.methodology.label}>
              {benchmark.methodology.text}
            </InfoBox>
          </div>
        </ScrollReveal>
      </Section>

      <ScanlineDivider />

      <Section alt>
        <ScrollReveal>
          <Eyebrow>{engagementDepths.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {engagementDepths.titleLead}{" "}
            <span className="accent">{engagementDepths.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <ScrollReveal delay={2}>
          <SectionSub>{engagementDepths.subtitle}</SectionSub>
        </ScrollReveal>
        <Grid cols={2} className="section-grid-medium scope-grid">
          {engagementDepths.items.map((item, index) => (
            <ScrollReveal key={item.title} delay={ENGAGEMENT_DELAYS[index]}>
              <IconCard title={item.title} description={item.description}>
                {item.tags ? (
                  <TagsRow className="engagement-tags">
                    {item.tags.map((tag) => (
                      <Tag key={tag.label} variant={tag.variant}>
                        {tag.label}
                      </Tag>
                    ))}
                  </TagsRow>
                ) : null}
              </IconCard>
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <Section>
        <ScrollReveal>
          <Eyebrow>{platformModules.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {platformModules.titleLead}{" "}
            <span className="accent">{platformModules.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={3} className="section-grid-medium scope-grid">
          {platformModules.items.map((item, index) => (
            <ScrollReveal key={item.title} delay={MODULE_DELAYS[index]}>
              <IconCard
                title={item.title}
                description={item.description}
                className={cn(
                  item.featured && "card--highlight-purple",
                  item.highlight && "card--highlight-cyan",
                )}
              >
                {item.tags ? (
                  <TagsRow className="engagement-tags">
                    {item.tags.map((tag) => (
                      <Tag key={tag.label} variant={tag.variant}>
                        {tag.label}
                      </Tag>
                    ))}
                  </TagsRow>
                ) : null}
              </IconCard>
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <ScanlineDivider />

      <Section alt>
        <ScrollReveal>
          <Eyebrow>{compliance.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {compliance.titleLead}{" "}
            <span className="accent">{compliance.titleAccent}</span>{" "}
            {compliance.titleRest}
          </SectionTitle>
        </ScrollReveal>
        <ScrollReveal delay={2}>
          <SectionSub>{compliance.subtitle}</SectionSub>
        </ScrollReveal>
        <ComplianceGrid items={[...compliance.items]} />
      </Section>

      <Section id="pricing">
        <ScrollReveal>
          <Eyebrow>{pricing.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {pricing.titleLead}{" "}
            <span className="accent">{pricing.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <ScrollReveal delay={2}>
          <SectionSub>{pricing.subtitle}</SectionSub>
        </ScrollReveal>
        <div className="pricing-grid">
          {pricing.tiers.map((tier, index) => (
            <PricingCard
              key={tier.tier}
              {...tier}
              delay={(index + 1) as RevealDelay}
            />
          ))}
        </div>
      </Section>

      <Section alt>
        <ScrollReveal>
          <Eyebrow>{steps.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            {steps.titleLead}{" "}
            <span className="accent">{steps.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <StepsFlow steps={[...steps.items]} />
      </Section>

      <Section>
        <FaqSection items={[...faq]} marginTop="compact" />
      </Section>

      <Section>
        <CtaStrip {...CTA_VORTEX} />
      </Section>
    </>
  );
}
