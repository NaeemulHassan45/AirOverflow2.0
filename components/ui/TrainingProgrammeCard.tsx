import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";
import type { TrainingProgramme } from "@/types/content";

export function TrainingProgrammeCard({
  icon,
  title,
  description,
  tags,
}: TrainingProgramme) {
  return (
    <Card>
      <div className="card-icon">{icon}</div>
      <div className="card-title">{title}</div>
      <div className="card-desc">{description}</div>
      <TagsRow>
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </TagsRow>
    </Card>
  );
}
