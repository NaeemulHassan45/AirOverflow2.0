import { TRAINING_PAGE } from "@/content/pages/training";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3, 1, 2, 3];

export function TrainingTrackRecordSection() {
  const { trackRecord } = TRAINING_PAGE;

  return (
    <Section>
      <ScrollReveal>
        <Eyebrow>{trackRecord.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {trackRecord.titleLead}{" "}
          <span className="accent">{trackRecord.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={3} className="section-grid-tight grid-3--training">
        {trackRecord.items.map((item, index) => (
          <ScrollReveal key={item.title} delay={DELAYS[index]}>
            <Card>
              <div className="card-title">{item.title}</div>
              <div className="card-desc">{item.description}</div>
            </Card>
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
