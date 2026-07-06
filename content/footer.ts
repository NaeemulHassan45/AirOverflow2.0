export const FOOTER_COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "VAPT", href: "/services/vapt" },
      { label: "Red Teaming", href: "/services/red-teaming" },
      { label: "DFIR", href: "/services/dfir" },
      { label: "Malware Analysis", href: "/services/malware-analysis" },
      { label: "Training", href: "/services/training" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Vortex — AI Pentest", href: "/products/vortex" },
      { label: "Arena — VLE/VTE", href: "/products/arena" },
      { label: "Showdown — CTF", href: "/products/showdown" },
      { label: "Warzone — A&D", href: "/products/warzone" },
      { label: "HuntMeDown", href: "/products/huntmedown" },
      { label: "All Products", href: "/products" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Partners", href: "/partners" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "https://careers.airoverflow.com", external: true },
      { label: "Blog", href: "https://blogs.airoverflow.com", external: true },
    ],
  },
] as const;
