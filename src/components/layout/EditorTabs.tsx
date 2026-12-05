"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, samePath } from "@/lib/nav";

export function EditorTabs() {
  const pathname = usePathname() ?? "/";

  return (
    <nav aria-label="Primary" className="min-w-0 flex-1">
      <ul className="no-scrollbar flex overflow-x-auto">
        {navItems.map((item) => {
          const active = samePath(pathname, item.href);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "group relative flex h-11 items-center gap-2 border-r border-border px-3 font-mono text-[13px] sm:px-4 transition-colors",
                  active ? "bg-bg text-text" : "text-muted hover:bg-surface-2 hover:text-text",
                ].join(" ")}
              >
                {/* active tab top highlight */}
                <span
                  aria-hidden="true"
                  className={[
                    "absolute inset-x-0 top-0 h-0.5 transition-colors",
                    active ? "bg-accent" : "bg-transparent group-hover:bg-border",
                  ].join(" ")}
                />
                <span aria-hidden="true" className={`text-[10px] font-semibold ${item.badgeClass}`}>
                  {item.badge}
                </span>
                <span>{item.file}</span>
                <span className="sr-only"> — {item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
