import type { Metadata } from "next";
import { CTA_PRODUCTS } from "@/content/cta-presets";
import { PARTNERS_PAGE } from "@/content/pages/partners";
import { PartnersClientsSection } from "@/components/sections/PartnersClientsSection";
import { PartnersStrategicSection } from "@/components/sections/PartnersStrategicSection";
import { PartnersTestimonialsSection } from "@/components/sections/PartnersTestimonialsSection";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";

export const metadata: Metadata = {
  title: "Partners & Clients",
  description:
    "AirOverflow partners with Resecurity, Trillium Information Security Systems (TISS), and Antigen Security. Clients include Pakistan government ministries, NCCS, nCERT, Air University, and international enterprises.",
};

export default function PartnersPage() {
  const { hero } = PARTNERS_PAGE;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Partners & Clients" },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleLead}
            <br />
            <span className="accent">{hero.titleAccent}</span>
          </>
        }
        description={hero.description}
      />

      <PartnersStrategicSection />
      <ScanlineDivider />
      <PartnersClientsSection />
      <PartnersTestimonialsSection />

      <Section>
        <CtaStrip {...CTA_PRODUCTS} />
      </Section>
    </>
  );
}
