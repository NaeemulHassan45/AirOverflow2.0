import { TerminalTypewriter } from "@/components/effects/TerminalTypewriter";
import type { TerminalLine } from "@/types/content";

interface TerminalProps {
  title: string;
  lines: TerminalLine[];
  loop?: boolean;
  minHeight?: number;
}

export function Terminal({ title, lines, loop = true, minHeight }: TerminalProps) {
  return (
    <div className="terminal">
      <div className="terminal-bar">
        <div className="t-dot r" />
        <div className="t-dot y" />
        <div className="t-dot g" />
        <span className="t-title-bar">{title}</span>
      </div>
      <TerminalTypewriter lines={lines} loop={loop} minHeight={minHeight} />
    </div>
  );
}
