import { hasProjects } from "@/data/profile";

export type NavItem = {
  href: string;
  label: string;
};

const all: (NavItem & { show: boolean })[] = [
  { href: "/", label: "Home", show: true },
  { href: "/about/", label: "About", show: true },
  { href: "/skills/", label: "Skills", show: true },
  { href: "/projects/", label: "Projects", show: hasProjects },
  { href: "/contact/", label: "Contact", show: true },
];

export const navItems: NavItem[] = all.filter((i) => i.show);

/** Normalise "/about" and "/about/" so they compare equal. */
export function samePath(a: string, b: string) {
  const n = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
  return n(a) === n(b);
}
