import Link from "next/link";
import { VORTEX_PRODUCT_TERMINAL } from "@/content/terminal-scripts/vortex-product";
import { FeatureList } from "@/components/ui/FeatureList";
import { ProductMiniStats } from "@/components/ui/ProductMiniStats";
import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";
import { Terminal } from "@/components/ui/Terminal";
import type { ProductHubCard } from "@/types/content";

function ProductHubTags({
  tags,
  className,
}: Pick<ProductHubCard, "tags"> & { className?: string }) {
  return (
    <TagsRow className={className}>
      {tags.map((tag) => (
        <Tag key={tag.label} variant={tag.variant}>
          {tag.label}
        </Tag>
      ))}
    </TagsRow>
  );
}

function ProductHubFeaturedCard({
  title,
  description,
  href,
  linkLabel,
  tags,
  features,
  terminalTitle,
}: ProductHubCard) {
  return (
    <Link href={href} className="card card--link product-hub-featured">
      <div className="product-hub-featured-inner">
        <div>
          <ProductHubTags tags={tags} className="tags-row--featured" />
          <div className="card-title card-title--xl">{title}</div>
          <p className="product-hub-desc">{description}</p>
          {features ? <FeatureList items={features} /> : null}
          <span className="card-link card-link--featured">{linkLabel}</span>
        </div>
        {terminalTitle ? (
          <Terminal
            title={terminalTitle}
            lines={VORTEX_PRODUCT_TERMINAL}
            minHeight={200}
          />
        ) : null}
      </div>
    </Link>
  );
}

function ProductHubStandardCard({
  title,
  description,
  href,
  linkLabel,
  tags,
  stats,
}: ProductHubCard) {
  return (
    <Link href={href} className="card card--link">
      <ProductHubTags tags={tags} className="tags-row--hub" />
      <div className="card-title card-title--lg">{title}</div>
      <p className="product-hub-desc-sm">{description}</p>
      {stats ? <ProductMiniStats stats={stats} /> : null}
      <span className="card-link card-link--hub-sm">{linkLabel}</span>
    </Link>
  );
}

export function ProductHubCardItem(item: ProductHubCard) {
  if (item.layout === "featured") {
    return <ProductHubFeaturedCard {...item} />;
  }

  return <ProductHubStandardCard {...item} />;
}
