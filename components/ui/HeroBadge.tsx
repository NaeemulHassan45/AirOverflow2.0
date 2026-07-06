interface HeroBadgeProps {
  children: React.ReactNode;
}

export function HeroBadge({ children }: HeroBadgeProps) {
  return (
    <div className="page-hero-badge">
      <span className="dot" aria-hidden="true" />
      {children}
    </div>
  );
}
