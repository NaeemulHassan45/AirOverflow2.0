"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { FaqItem } from "@/types/content";

interface FaqSectionProps {
  items: FaqItem[];
  marginTop?: "default" | "compact";
}

export function FaqSection({ items, marginTop = "default" }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <ScrollReveal>
        <Eyebrow>FAQ</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          Common <span className="accent">Questions</span>
        </SectionTitle>
      </ScrollReveal>
      <ScrollReveal delay={2}>
        <div
          className={
            marginTop === "compact" ? "faq-container faq-container--compact" : "faq-container"
          }
        >
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className={`faq-q${isOpen ? " open" : ""}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  {item.question}
                  <span>+</span>
                </button>
                <div className={`faq-a${isOpen ? " open" : ""}`}>{item.answer}</div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </>
  );
}
