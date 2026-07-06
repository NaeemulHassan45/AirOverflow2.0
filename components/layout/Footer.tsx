import Link from "next/link";
import { FOOTER_COLUMNS } from "@/content/footer";
import { SITE } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo showAccentLine={false} />
            <p>
              Engineering the Future of Cyber Security. Global firm delivering
              expert services and purpose-built security products worldwide.
            </p>
            <div className="footer-socials">
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                in
              </a>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                f
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                ig
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <div className="footer-col-title">{column.title}</div>
              <ul className="footer-links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            © 2026 <span>AirOverflow</span> · Business Incubation Center, Air
            University, E-9, Islamabad
          </div>
          <div className="footer-copy" style={{ color: "var(--muted)" }}>
            {SITE.email} · {SITE.phone}
          </div>
        </div>
      </div>
    </footer>
  );
}
