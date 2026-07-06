import { CTA_DEFAULT } from "@/content/cta-presets";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";
import { DetailPageHero } from "@/components/ui/DetailPageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqSection } from "@/components/ui/FaqSection";
import { FeatureList } from "@/components/ui/FeatureList";
import { Grid } from "@/components/ui/Grid";
import { InfoBox } from "@/components/ui/InfoBox";
import { RichFeatureList } from "@/components/ui/RichFeatureList";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay, ServicePageContent } from "@/types/content";

const SCOPE_DELAYS: RevealDelay[] = [1, 2, 1, 2];

interface ServiceDetailPageProps {
  content: ServicePageContent;
}

export function ServiceDetailPage({ content }: ServiceDetailPageProps) {
  const { hero, scope, process, faq, breadcrumbCurrent } = content;

  return (
    <>
      <DetailPageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: breadcrumbCurrent },
        ]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        description={hero.description}
        tags={hero.tags}
        actions={[hero.primaryCta, hero.secondaryCta]}
      />

      <Section>
        <ScrollReveal>
          <Eyebrow>{scope.eyebrow}</Eyebrow>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <SectionTitle>
            What We <span className="accent">{scope.titleAccent}</span>
          </SectionTitle>
        </ScrollReveal>
        <Grid cols={2} className="section-grid-medium scope-grid">
          {scope.boxes.map((box, index) => (
            <ScrollReveal key={box.label} delay={SCOPE_DELAYS[index]}>
              <InfoBox label={box.label} variant="content">
                <FeatureList items={box.items} />
              </InfoBox>
            </ScrollReveal>
          ))}
        </Grid>
      </Section>

      <ScanlineDivider />

      <Section alt>
        <div className="col-2">
          <ScrollReveal direction="left">
            <Eyebrow>{process.left.eyebrow}</Eyebrow>
            <SectionTitle>
              {process.left.titleLead}{" "}
              <span className="accent">{process.left.titleAccent}</span>
            </SectionTitle>
            <RichFeatureList
              items={process.left.items}
              className="feature-list--spaced"
            />
          </ScrollReveal>
          <ScrollReveal direction="right" delay={2}>
            <Eyebrow>{process.right.eyebrow}</Eyebrow>
            <SectionTitle>
              {process.right.titleLead}{" "}
              <span className="accent">{process.right.titleAccent}</span>
            </SectionTitle>
            <RichFeatureList
              items={process.right.items}
              className="feature-list--spaced"
            />
          </ScrollReveal>
        </div>
      </Section>

      <Section>
        <FaqSection items={faq} />
      </Section>

      <Section>
        <CtaStrip {...CTA_DEFAULT} />
      </Section>
    </>
  );
}
