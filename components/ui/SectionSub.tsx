interface SectionSubProps {
  children: React.ReactNode;
}

export function SectionSub({ children }: SectionSubProps) {
  return <p className="section-sub">{children}</p>;
}
