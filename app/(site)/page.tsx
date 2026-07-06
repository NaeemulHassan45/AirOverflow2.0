import type { Metadata } from "next";
import { CTA_DEFAULT } from "@/content/cta-presets";
import { ClientTicker } from "@/components/sections/ClientTicker";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeProductsPreview } from "@/components/sections/HomeProductsPreview";
import { HomeServicesPreview } from "@/components/sections/HomeServicesPreview";
import { HomeStatsSection } from "@/components/sections/HomeStatsSection";
import { HomeTestimonialsSection } from "@/components/sections/HomeTestimonialsSection";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";

export const metadata: Metadata = {
  title: "Home — Engineering the Future of Cyber Security",
  description:
    "AirOverflow delivers VAPT, Red Teaming, DFIR, Malware Analysis, AI Pentesting and cybersecurity training worldwide. Products: Arena, Vortex, Showdown, Warzone, HuntMeDown.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ClientTicker />
      <HomeServicesPreview />
      <ScanlineDivider />
      <HomeProductsPreview />
      <HomeStatsSection />
      <HomeTestimonialsSection />
      <Section>
        <CtaStrip {...CTA_DEFAULT} />
      </Section>
    </>
  );
}
