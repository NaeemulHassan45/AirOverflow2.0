"use client";

import { useEffect, useRef } from "react";
import type { TerminalLine } from "@/types/content";

const CHAR_DELAY = 32;
const POST_CMD_DELAY = 350;
const LINE_DELAY = 180;
const LOOP_RESET_DELAY = 3500;
const INITIAL_DELAY = 600;
const DEFAULT_PROMPT = "airoverflow@vortex:~$ ";

interface TerminalTypewriterProps {
  lines: TerminalLine[];
  loop?: boolean;
  minHeight?: number;
}

export function TerminalTypewriter({
  lines,
  loop = true,
  minHeight = 280,
}: TerminalTypewriterProps) {
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const output = outputRef.current;
    if (!output) return;

    const terminalOutput = output;

    let lineIndex = 0;
    let cancelled = false;
    const timeouts = new Set<ReturnType<typeof setTimeout>>();

    function schedule(callback: () => void, delay: number) {
      const id = setTimeout(() => {
        timeouts.delete(id);
        if (!cancelled) callback();
      }, delay);
      timeouts.add(id);
    }

    function nextLine() {
      if (cancelled) return;

      if (lineIndex >= lines.length) {
        if (loop) {
          schedule(() => {
            lineIndex = 0;
            terminalOutput.innerHTML = "";
            nextLine();
          }, LOOP_RESET_DELAY);
        }
        return;
      }

      const line = lines[lineIndex];

      if ("cmd" in line) {
        const command = line.cmd;
        const row = document.createElement("div");
        row.innerHTML = `<span class="t-prompt">${line.prompt ?? DEFAULT_PROMPT}</span>`;
        terminalOutput.appendChild(row);

        const commandSpan = document.createElement("span");
        commandSpan.className = "t-cmd";
        row.appendChild(commandSpan);

        const cursor = document.createElement("span");
        cursor.className = "t-cursor";
        row.appendChild(cursor);

        let charIndex = 0;

        function typeChar() {
          if (cancelled) return;

          if (charIndex < command.length) {
            commandSpan.textContent += command[charIndex];
            charIndex += 1;
            schedule(typeChar, CHAR_DELAY);
            return;
          }

          row.removeChild(cursor);
          lineIndex += 1;
          schedule(nextLine, POST_CMD_DELAY);
        }

        typeChar();
        return;
      }

      const row = document.createElement("div");
      row.className = `t-${line.type ?? "out"}`;
      row.textContent = line.text;
      terminalOutput.appendChild(row);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
      lineIndex += 1;
      schedule(nextLine, line.delay ?? LINE_DELAY);
    }

    schedule(nextLine, INITIAL_DELAY);

    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [lines, loop]);

  return (
    <div
      ref={outputRef}
      className="terminal-body"
      style={{ minHeight }}
    />
  );
}
