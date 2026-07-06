import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";
import type { PortfolioItem } from "@/types/content";

export function PortfolioCard({ title, description, tags }: PortfolioItem) {
  return (
    <Card>
      <TagsRow className="tags-row--card">
        {tags.map((tag) => (
          <Tag key={tag.label} variant={tag.variant}>
            {tag.label}
          </Tag>
        ))}
      </TagsRow>
      <div className="card-title">{title}</div>
      <div className="card-desc">{description}</div>
    </Card>
  );
}
