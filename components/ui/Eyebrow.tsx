interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return <div className={className ? `eyebrow ${className}` : "eyebrow"}>{children}</div>;
}
