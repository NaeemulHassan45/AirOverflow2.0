interface CalloutBoxProps {
  label: string;
  children: React.ReactNode;
}

export function CalloutBox({ label, children }: CalloutBoxProps) {
  return (
    <div className="callout-box">
      <div className="callout-box-label">{label}</div>
      <p className="callout-box-text">{children}</p>
    </div>
  );
}
