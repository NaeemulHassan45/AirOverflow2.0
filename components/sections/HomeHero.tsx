import { HERO_TERMINAL_LINES } from "@/content/terminal-scripts/hero";
import { HOME_HERO_STATS } from "@/content/pages/home";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { HeroBadge } from "@/components/ui/HeroBadge";
import { Terminal } from "@/components/ui/Terminal";

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero-inner">
        <ScrollReveal direction="left">
          <HeroBadge>Global Cybersecurity Operations — Active</HeroBadge>
          <h1 className="home-hero-title">
            Engineering
            <br />
            <span className="home-hero-accent-purple">Cyber Defense</span>
            <br />
            <span className="home-hero-accent-cyan">
              At Every Layer — Globally
            </span>
          </h1>
          <p className="home-hero-desc">
            AirOverflow delivers expert VAPT, Red Teaming, DFIR, and Malware
            Analysis — backed by purpose-built products that train, test, and
            protect organizations worldwide.
          </p>
          <div className="btn-group home-hero-actions">
            <Button variant="primary" href="/contact">
              ⟶ &nbsp;Free Consultation
            </Button>
            <Button variant="outline" href="/products">
              Explore Products
            </Button>
          </div>
          <div className="hero-stats">
            {HOME_HERO_STATS.map((stat) => (
              <div key={stat.label} className="hero-stat-item">
                <div className="hero-stat-value">
                  {stat.value}
                  <span className="hero-stat-suffix">{stat.suffix}</span>
                </div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={2}>
          <Terminal
            title="vortex@airoverflow — pentest-engine"
            lines={HERO_TERMINAL_LINES}
            minHeight={280}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
