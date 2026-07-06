"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import type { RevealDelay } from "@/types/content";

const DIRECTION_CLASS = {
  up: "reveal",
  left: "reveal-l",
  right: "reveal-r",
} as const;

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: keyof typeof DIRECTION_CLASS;
  delay?: RevealDelay;
  className?: string;
}

export function ScrollReveal({
  children,
  direction = "up",
  delay,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("vis");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        DIRECTION_CLASS[direction],
        delay && `d${delay}`,
        className,
      )}
    >
      {children}
    </div>
  );
}
