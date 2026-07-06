import type { Metadata } from "next";
import { CTA_PRODUCTS } from "@/content/cta-presets";
import { PRODUCTS_PAGE } from "@/content/pages/products";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ProductsHubGrid } from "@/components/sections/ProductsHubGrid";
import { Section } from "@/components/sections/Section";

export const metadata: Metadata = {
  title: "Products — Vortex, Arena, Showdown, Warzone, HuntMeDown",
  description:
    "AirOverflow's purpose-built cybersecurity products: Vortex AI pentest engine, Arena global training platform, Showdown CTF, Warzone attack defense, HuntMeDown bug bounty.",
};

export default function ProductsPage() {
  const { hero } = PRODUCTS_PAGE;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products" },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleLead}{" "}
            <span className="accent">{hero.titleAccent}</span>
          </>
        }
        description={hero.description}
      />

      <ProductsHubGrid />

      <Section>
        <CtaStrip {...CTA_PRODUCTS} />
      </Section>
    </>
  );
}
