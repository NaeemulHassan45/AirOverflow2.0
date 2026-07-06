import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";
import type { Partner } from "@/types/content";

export function PartnerCard({ name, role, description, tags }: Partner) {
  return (
    <div className="partner-card">
      <div className="partner-name">{name}</div>
      <div className="partner-role">{role}</div>
      <div className="partner-desc">{description}</div>
      <TagsRow>
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </TagsRow>
    </div>
  );
}
