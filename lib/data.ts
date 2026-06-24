export type NavLink = {
  label: string;
  href: string;
};

export type PricingTier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
};

export const APP_NAME = "Pulse Analytics";
export const APP_TAGLINE = "SaaS intelligence that moves at the speed of your growth.";
export const APP_DESCRIPTION =
  "Real-time metrics, revenue tracking, and user behavior insights — all in one unified dashboard built for modern SaaS teams.";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Analytics", href: "#analytics" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export const navCTA = {
  label: "Get Started Free",
  href: "#dashboard",
};

export const footerLinks = {
  product: [
    { label: "Dashboard", href: "#dashboard" },
    { label: "Analytics", href: "#analytics" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#about" },
  ],
  company: [
    { label: "About", href: "#about" },
    { label: "Blog", href: "#about" },
    { label: "Careers", href: "#about" },
    { label: "Press", href: "#about" },
  ],
  support: [
    { label: "Documentation", href: "#about" },
    { label: "API Reference", href: "#about" },
    { label: "Status", href: "#about" },
    { label: "Contact", href: "#about" },
  ],
};