export const siteConfig = {
  name: "AlgoVision",
  shortName: "AlgoVision",
  description:
    "An interactive playground for watching algorithms think, step by step.",
  url: "https://algovision.app",
  ogImage: "/og.png",
  links: {
    github: "https://github.com/your-org/algovision",
  },
} as const;

export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
};

export const mainNav: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Visualizer", href: "/visualizer" },
  { title: "Design System", href: "/design-system" },
];
