import Link from "next/link";

interface LogoProps {
  href?: string;
  showAccentLine?: boolean;
}

export function Logo({ href = "/", showAccentLine = true }: LogoProps) {
  return (
    <Link href={href} className="nav-logo">
      <div className="nav-logo-mark">
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <polygon
            points="18,2 34,30 2,30"
            fill="none"
            stroke="#5B4FE8"
            strokeWidth="2"
          />
          <polygon
            points="18,8 30,28 6,28"
            fill="rgba(91,79,232,0.15)"
            stroke="#7B6FFF"
            strokeWidth="1"
          />
          <circle
            cx="18"
            cy="18"
            r="5"
            fill="none"
            stroke="#00C8FF"
            strokeWidth="1.5"
          />
          <circle cx="18" cy="18" r="2" fill="#5B4FE8" />
          {showAccentLine && (
            <line
              x1="18"
              y1="13"
              x2="18"
              y2="2"
              stroke="#00C8FF"
              strokeWidth="1"
              opacity="0.5"
            />
          )}
        </svg>
      </div>
      <span className="nav-logo-text">
        Air<span>Overflow</span>
      </span>
    </Link>
  );
}
