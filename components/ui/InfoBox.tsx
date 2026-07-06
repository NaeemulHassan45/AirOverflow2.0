interface InfoBoxProps {
  label: string;
  children: React.ReactNode;
  variant?: "text" | "content";
}

export function InfoBox({ label, children, variant = "text" }: InfoBoxProps) {
  return (
    <div className="info-box">
      <div className="info-box-label">{label}</div>
      {variant === "content" ? (
        children
      ) : (
        <div className="info-box-text">{children}</div>
      )}
    </div>
  );
}
