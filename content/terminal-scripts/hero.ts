import type { TerminalLine } from "@/types/content";

export const HERO_TERMINAL_LINES: TerminalLine[] = [
  { cmd: "vortex engage --target org.example --depth standard" },
  { type: "cyan", text: "→ Initializing isolated micro-VM sandbox..." },
  { type: "cyan", text: "→ Mapping 312 endpoints across 4 subdomains" },
  { type: "cyan", text: "→ Profiling authentication flows..." },
  { type: "warn", text: "[!] SQL injection vector — confirming with timing delta..." },
  { type: "warn", text: "[!] Privilege escalation via misconfigured role" },
  { type: "err", text: "[CRITICAL] Admin access confirmed. 0 humans in loop." },
  { type: "ok", text: "[+] 9 findings. Precision: 100%. False positives: 0" },
  { cmd: "vortex report --export pdf --compliance iso27001" },
  { type: "ok", text: "✓ Report: /reports/engagement-2026.pdf — 3h 12m" },
];
