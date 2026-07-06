interface ClientCardProps {
  title: string;
  description: string;
}

export function ClientCard({ title, description }: ClientCardProps) {
  return (
    <div className="card card--compact">
      <div className="card-title">{title}</div>
      <div className="card-desc">{description}</div>
    </div>
  );
}
