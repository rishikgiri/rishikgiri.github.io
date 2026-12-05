"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, samePath } from "@/lib/nav";
import { Icon } from "@/components/ui/Icon";

export function NavLinks() {
  const pathname = usePathname() ?? "/";
  return (
    <nav aria-label="Primary" className="hidden md:block">
      <ul className="flex items-center gap-1 rounded-full border border-border bg-surface/60 p-1">
        {navItems.map((item) => {
          const active = samePath(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "block rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  active ? "bg-accent/12 text-accent" : "text-muted hover:text-text",
                ].join(" ")}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function MobileMenu() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigating
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:text-text"
      >
        <Icon name={open ? "x" : "menu"} className="size-4" />
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary"
          className="absolute inset-x-0 top-full border-b border-border bg-surface/95 shadow-[var(--shadow)] backdrop-blur"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {navItems.map((item) => {
              const active = samePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium",
                      active ? "bg-accent/10 text-accent" : "text-text hover:bg-surface-2",
                    ].join(" ")}
                  >
                    {item.label}
                    <Icon name="arrow-right" className="size-4 opacity-50" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
