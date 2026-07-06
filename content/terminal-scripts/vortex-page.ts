import type { TerminalLine } from "@/types/content";

export const VORTEX_PAGE_TERMINAL: TerminalLine[] = [
  { cmd: "vortex engage --target api.example.com --depth standard" },
  { type: "cyan", text: "→ Micro-VM sandbox initialized" },
  { type: "cyan", text: "→ Mapping attack surface: 247 endpoints" },
  { type: "cyan", text: "→ Profiling authentication flows..." },
  { type: "warn", text: "[!] Blind SQL injection — 847ms timing delta" },
  { type: "warn", text: "[!] Mass assignment on /signup → admin escalation" },
  { type: "warn", text: "[!] Permissive CORS reflecting credentials" },
  { type: "err", text: "[CRITICAL] Privilege escalation chain confirmed" },
  { type: "ok", text: "[+] 11 findings. 100% precision. 0 false positives." },
  { cmd: "vortex report --export pdf --compliance pci-dss" },
  { type: "ok", text: "✓ /reports/vortex-2026.pdf · Duration: 3h 12m" },
];
