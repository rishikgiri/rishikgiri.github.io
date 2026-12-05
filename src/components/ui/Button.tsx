import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  /** Use a plain <a> (e.g. mailto:, file downloads) */
  plain?: boolean;
  className?: string;
};

const base =
  "group inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-200 motion-safe:hover:-translate-y-0.5";
const variants = {
  primary:
    "bg-accent text-on-accent shadow-[0_8px_24px_-10px_var(--accent)] hover:shadow-[0_12px_30px_-10px_var(--accent)] hover:brightness-110",
  secondary: "border border-border bg-surface text-text shadow-[var(--shadow)] hover:border-accent/50 hover:text-accent",
  ghost: "text-muted hover:bg-surface-2 hover:text-text",
};

export function Button({ href, children, variant = "primary", external, plain, className = "" }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (plain) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
