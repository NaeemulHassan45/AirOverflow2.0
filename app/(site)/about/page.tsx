import type { Metadata } from "next";
import { CTA_DEFAULT } from "@/content/cta-presets";
import { ABOUT_PAGE } from "@/content/pages/about";
import { AboutCommunitySection } from "@/components/sections/AboutCommunitySection";
import { AboutMissionSection } from "@/components/sections/AboutMissionSection";
import { AboutServicesSection } from "@/components/sections/AboutServicesSection";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "AirOverflow is a global cybersecurity firm with OSCP+, OSED, CREST-certified experts delivering VAPT, red teaming, DFIR, and purpose-built security products.",
};

export default function AboutPage() {
  const { hero } = ABOUT_PAGE;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleLead}
            <br />
            <span className="accent">{hero.titleAccent}</span> {hero.titleRest}
          </>
        }
        description={hero.description}
      />

      <AboutMissionSection />
      <ScanlineDivider />
      <AboutServicesSection />
      <AboutCommunitySection />

      <Section>
        <CtaStrip {...CTA_DEFAULT} />
      </Section>
    </>
  );
}
