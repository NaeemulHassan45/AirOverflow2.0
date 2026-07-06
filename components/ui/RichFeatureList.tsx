interface RichFeatureListProps {
  items: string[];
  className?: string;
}

export function RichFeatureList({ items, className }: RichFeatureListProps) {
  return (
    <ul className={className ? `feature-list ${className}` : "feature-list"}>
      {items.map((item) => {
        const separatorIndex = item.indexOf(" — ");
        if (separatorIndex === -1) {
          return <li key={item}>{item}</li>;
        }
        const label = item.slice(0, separatorIndex);
        const text = item.slice(separatorIndex + 3);
        return (
          <li key={item}>
            <b>{label}</b> — {text}
          </li>
        );
      })}
    </ul>
  );
}
