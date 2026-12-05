import { hasProjects } from "@/data/profile";

export type NavItem = {
  href: string;
  /** Editor-tab style file name */
  file: string;
  /** Plain-language label (used for aria and the command palette) */
  label: string;
  /** Short language badge shown before the file name */
  badge: string;
  badgeClass: string;
};

const all: (NavItem & { show: boolean })[] = [
  { href: "/", file: "home.tsx", label: "Home", badge: "TSX", badgeClass: "text-accent-2", show: true },
  { href: "/about/", file: "about.ts", label: "About", badge: "TS", badgeClass: "text-accent-2", show: true },
  { href: "/skills/", file: "skills.json", label: "Skills", badge: "{}", badgeClass: "text-warn", show: true },
  { href: "/projects/", file: "projects.md", label: "Projects", badge: "MD", badgeClass: "text-muted", show: hasProjects },
  { href: "/contact/", file: "contact.sh", label: "Contact", badge: "$_", badgeClass: "text-accent", show: true },
];

export const navItems: NavItem[] = all.filter((i) => i.show);

/** Normalise "/about" and "/about/" so they compare equal. */
export function samePath(a: string, b: string) {
  const n = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
  return n(a) === n(b);
}
