import {
  CERTIFICATIONS,
  CERTIFICATIONS_CALLOUT,
} from "@/content/certifications";
import { ABOUT_PAGE } from "@/content/pages/about";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { CalloutBox } from "@/components/ui/CalloutBox";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InfoBox } from "@/components/ui/InfoBox";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";

export function AboutMissionSection() {
  const { mission, certifications } = ABOUT_PAGE;

  return (
    <Section>
      <div className="col-2">
        <ScrollReveal direction="left">
          <Eyebrow>{mission.eyebrow}</Eyebrow>
          <SectionTitle>
            {mission.titleLead}{" "}
            <span className="accent">{mission.titleAccent}</span>
          </SectionTitle>
          <div className="info-box-stack">
            {mission.boxes.map((box) => (
              <InfoBox key={box.label} label={box.label}>
                {box.text}
              </InfoBox>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={2}>
          <Eyebrow>{certifications.eyebrow}</Eyebrow>
          <SectionTitle>
            {certifications.titleLead}{" "}
            <span className="accent">{certifications.titleAccent}</span>
          </SectionTitle>
          <p className="cert-intro">{certifications.intro}</p>
          <TagsRow>
            {CERTIFICATIONS.map((cert) => (
              <Tag key={cert}>{cert}</Tag>
            ))}
          </TagsRow>
          <CalloutBox label={CERTIFICATIONS_CALLOUT.label}>
            {CERTIFICATIONS_CALLOUT.text}
          </CalloutBox>
        </ScrollReveal>
      </div>
    </Section>
  );
}
