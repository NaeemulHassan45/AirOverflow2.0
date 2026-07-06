interface ProductMiniStatsProps {
  stats: { value: string; label: string }[];
}

export function ProductMiniStats({ stats }: ProductMiniStatsProps) {
  return (
    <div className="product-mini-stats">
      {stats.map((stat) => (
        <div key={stat.label} className="product-mini-stat">
          <div className="product-mini-stat-value">{stat.value}</div>
          <div className="product-mini-stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
