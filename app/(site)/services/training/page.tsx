import type { Metadata } from "next";
import { CTA_TRAINING } from "@/content/cta-presets";
import { TRAINING_PAGE } from "@/content/pages/training";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";
import { TrainingDeliverySection } from "@/components/sections/TrainingDeliverySection";
import { TrainingProgrammesSection } from "@/components/sections/TrainingProgrammesSection";
import { TrainingTrackRecordSection } from "@/components/sections/TrainingTrackRecordSection";

export const metadata: Metadata = {
  title: "Cybersecurity Training",
  description:
    "AirOverflow delivers hands-on cybersecurity training globally — ethical hacking, malware analysis, DFIR, CTF competitions. Online via Arena or on-site.",
};

export default function TrainingPage() {
  const { hero } = TRAINING_PAGE;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Training" },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleLead}{" "}
            <span className="accent">{hero.titleAccent}</span>
          </>
        }
        description={hero.description}
        actions={[...hero.actions]}
      />

      <TrainingProgrammesSection />
      <ScanlineDivider />
      <TrainingDeliverySection />
      <TrainingTrackRecordSection />

      <Section>
        <CtaStrip {...CTA_TRAINING} />
      </Section>
    </>
  );
}
