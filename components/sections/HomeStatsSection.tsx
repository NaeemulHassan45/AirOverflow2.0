import { HOME_STATS } from "@/content/pages/home";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/sections/Section";
import { StatCard } from "@/components/ui/StatCard";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3, 4];

export function HomeStatsSection() {
  return (
    <Section>
      <Grid cols={4}>
        {HOME_STATS.map((stat, index) => (
          <StatCard
            key={stat.label}
            count={stat.count}
            suffix={stat.suffix}
            prefix={stat.prefix}
            label={stat.label}
            sub={stat.sub}
            staticDisplay={stat.staticDisplay}
            delay={DELAYS[index]}
          />
        ))}
      </Grid>
    </Section>
  );
}
