import { PRODUCTS_HUB } from "@/content/products";
import { Section } from "@/components/sections/Section";
import { ProductHubCardItem } from "@/components/ui/ProductHubCard";

export function ProductsHubGrid() {
  return (
    <Section>
      <div className="products-hub-grid">
        {PRODUCTS_HUB.map((product) => (
          <ProductHubCardItem key={product.title} {...product} />
        ))}
      </div>
    </Section>
  );
}
