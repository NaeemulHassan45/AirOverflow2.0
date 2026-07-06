import { CLIENT_TICKER } from "@/content/clients";

export function ClientTicker() {
  const items = [...CLIENT_TICKER, ...CLIENT_TICKER];

  return (
    <div className="ticker-section">
      <div className="ticker-label">
        Trusted by governments, enterprises &amp; institutions worldwide
      </div>
      <div className="ticker-wrap">
        <div className="ticker-track">
          {items.flatMap((client, index) => [
            <span key={`${client}-name-${index}`} className="ticker-item">
              {client}
            </span>,
            <span key={`${client}-sep-${index}`} className="ticker-item ticker-sep">
              ◆
            </span>,
          ])}
        </div>
      </div>
    </div>
  );
}
