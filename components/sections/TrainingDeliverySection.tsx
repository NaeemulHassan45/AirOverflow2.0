import { TRAINING_PAGE } from "@/content/pages/training";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { InfoBox } from "@/components/ui/InfoBox";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function TrainingDeliverySection() {
  const { delivery } = TRAINING_PAGE;

  return (
    <Section alt>
      <ScrollReveal>
        <Eyebrow>{delivery.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {delivery.titleLead}{" "}
          <span className="accent">{delivery.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={2} className="section-grid-tight">
        {delivery.boxes.map((box, index) => (
          <ScrollReveal key={box.label} delay={index === 0 ? 1 : 2}>
            <InfoBox label={box.label}>{box.text}</InfoBox>
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
