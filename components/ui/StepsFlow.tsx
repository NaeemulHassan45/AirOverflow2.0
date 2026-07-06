import { ScrollReveal } from "@/components/effects/ScrollReveal";
import type { RevealDelay, StepItem } from "@/types/content";

interface StepsFlowProps {
  steps: StepItem[];
  delay?: RevealDelay;
}

export function StepsFlow({ steps, delay = 2 }: StepsFlowProps) {
  return (
    <ScrollReveal delay={delay}>
      <div className="steps">
        {steps.map((step) => (
          <div key={step.num} className="step">
            <div className="step-num">{step.num}</div>
            <div className="step-title">{step.title}</div>
            <div className="step-desc">{step.description}</div>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
