export const MAIN_NAV = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Partners", href: "/partners" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Training", href: "/services/training" },
  { label: "Contact", href: "/contact" },
] as const;

export const MOBILE_NAV = [
  { label: "Home", href: "/" },
  ...MAIN_NAV,
] as const;
