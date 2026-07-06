"use client";

import { useEffect, useRef } from "react";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import type { RevealDelay } from "@/types/content";

interface StatCardProps {
  count?: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sub?: string;
  staticDisplay?: string;
  delay?: RevealDelay;
}

function animateCount(
  element: HTMLElement,
  target: number,
  suffix = "",
  prefix = "",
) {
  let current = 0;
  const step = target / 55;

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    element.textContent = `${prefix}${Math.floor(current)}${suffix}`;
    if (current >= target) clearInterval(timer);
  }, 20);
}

export function StatCard({
  count,
  suffix = "",
  prefix = "",
  label,
  sub,
  staticDisplay,
  delay,
}: StatCardProps) {
  const numRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (staticDisplay || count === undefined) return;

    const element = numRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          animateCount(element, count, suffix, prefix);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [count, suffix, prefix, staticDisplay]);

  const initialDisplay =
    staticDisplay ?? (count !== undefined ? `${count}${suffix}` : "");

  return (
    <ScrollReveal delay={delay} className="stat-card">
      <div
        ref={numRef}
        className="stat-num"
        data-count={count}
        data-suffix={suffix}
        data-prefix={prefix}
      >
        {initialDisplay}
      </div>
      <div className="stat-label">{label}</div>
      {sub ? <div className="stat-sub">{sub}</div> : null}
    </ScrollReveal>
  );
}
