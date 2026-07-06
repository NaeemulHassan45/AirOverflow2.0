import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Card } from "@/components/ui/Card";

export function WarzoneLiveFeed() {
  return (
    <ScrollReveal direction="right" delay={2}>
      <Card className="warzone-feed-card">
        <div className="warzone-feed">
          <div className="warzone-feed-line warzone-feed-line--cyan">
            {"// Warzone Scoring Engine — Live"}
          </div>
          <div className="warzone-feed-line warzone-feed-line--purple">
            [ATTACK] Team Nexus → captured flag from Team Alpha
          </div>
          <div className="warzone-feed-line warzone-feed-line--red">
            [ALERT] Team Alpha — /api/login service is DOWN
          </div>
          <div className="warzone-feed-line warzone-feed-line--green">
            [PATCH] Team Alpha deployed fix — service restored (+50 pts)
          </div>
          <div className="warzone-feed-line warzone-feed-line--purple">
            [ATTACK] Team Alpha → exploited SQLi on Team Delta
          </div>
          <div className="warzone-feed-line warzone-feed-line--amber">
            [SCORE] Team Alpha: 2,340 | Team Nexus: 2,105
          </div>
          <div className="warzone-feed-line warzone-feed-line--muted">
            Time remaining: 01:24:33
          </div>
        </div>
      </Card>
    </ScrollReveal>
  );
}
