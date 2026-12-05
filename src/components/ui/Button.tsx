import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
};

const base =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 font-mono text-sm font-medium transition-all duration-200 motion-safe:hover:-translate-y-0.5";
const variants = {
  primary: "bg-accent text-bg hover:brightness-110 shadow-[0_0_0_1px_var(--accent)]",
  secondary: "border border-border bg-surface text-text hover:border-accent-2 hover:text-accent-2",
};

export function Button({ href, children, variant = "primary", external }: Props) {
  const cls = `${base} ${variants[variant]}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
