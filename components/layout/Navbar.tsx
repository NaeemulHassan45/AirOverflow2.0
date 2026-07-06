"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MAIN_NAV, MOBILE_NAV } from "@/content/navigation";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <nav id="navbar" data-scrolled={scrolled}>
        <div className="nav-inner">
          <Logo />
          <ul className="nav-links">
            {MAIN_NAV.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={pathname === href ? "active" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="nav-cta">
            Get Started
          </Link>
          <button
            type="button"
            className="hamburger"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
        {MOBILE_NAV.map(({ label, href }) => (
          <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
            {label}
          </Link>
        ))}
      </div>
    </>
  );
}
