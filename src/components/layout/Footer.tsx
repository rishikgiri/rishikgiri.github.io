import Link from "next/link";
import { contact, hasEmail, person } from "@/data/profile";
import { navItems } from "@/lib/nav";
import { Icon, socialIcon } from "@/components/ui/Icon";
import { initials } from "./Header";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-border bg-surface/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-sm font-bold text-on-accent"
            >
              {initials(person.name)}
            </span>
            <span className="font-semibold">{person.name}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{person.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Pages</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-text/80 transition-colors hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Connect</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {hasEmail && (
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 text-text/80 transition-colors hover:text-accent">
                  <Icon name="mail" className="size-4" /> Email
                </a>
              </li>
            )}
            {contact.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text/80 transition-colors hover:text-accent"
                >
                  <Icon name={socialIcon(s.label)} className="size-4" /> {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {year} {person.name}. All rights reserved.
          </p>
          <p>
            Press <kbd className="rounded border border-border px-1 font-mono">Ctrl</kbd> /{" "}
            <kbd className="rounded border border-border px-1 font-mono">⌘</kbd> +{" "}
            <kbd className="rounded border border-border px-1 font-mono">K</kbd> to jump anywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
