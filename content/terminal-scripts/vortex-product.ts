import type { TerminalLine } from "@/types/content";

export const VORTEX_PRODUCT_TERMINAL: TerminalLine[] = [
  { cmd: "vortex engage --target api.target.org --depth focused" },
  { type: "cyan", text: "→ Sandbox initialized. Scanning 89 endpoints." },
  { type: "warn", text: "[!] Auth bypass on /admin/users — confirming..." },
  { type: "err", text: "[CRITICAL] Unauthenticated admin access confirmed" },
  { type: "ok", text: "[+] 6 findings. 0 false positives. Report in 58 min." },
];
