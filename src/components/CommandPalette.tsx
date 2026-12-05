"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { contact, hasEmail, hasProjects, featuredProjects } from "@/data/profile";
import { navItems } from "@/lib/nav";
import { OPEN_PALETTE_EVENT } from "@/lib/palette";
import { isDarkTheme, setTheme } from "@/lib/theme";

type Command = {
  id: string;
  group: "Go to" | "Section" | "Links" | "Actions";
  label: string;
  hint: string;
  keywords?: string;
  run: () => void;
};

export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();

  const close = useCallback(() => dialogRef.current?.close(), []);

  const open = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    setQuery("");
    setActive(0);
    d.showModal();
    inputRef.current?.focus();
  }, []);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => router.push(href);
    const ext = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");
    const list: Command[] = navItems.map((n) => ({
      id: `page-${n.href}`,
      group: "Go to",
      label: n.label,
      hint: n.file,
      run: go(n.href),
    }));
    list.push({ id: "sec-what", group: "Section", label: "What I do", hint: "home › #what-i-do", keywords: "services focus", run: go("/#what-i-do") });
    if (hasProjects && featuredProjects.length > 0) {
      list.push({ id: "sec-featured", group: "Section", label: "Featured projects", hint: "home › #featured", run: go("/#featured") });
    }
    list.push({ id: "sec-cert", group: "Section", label: "Certification", hint: "about › #certification", keywords: "adobe certified", run: go("/about/#certification") });
    for (const s of contact.socials) {
      list.push({ id: `link-${s.label}`, group: "Links", label: `Open ${s.label}`, hint: s.handle, run: ext(s.href) });
    }
    if (hasEmail) {
      list.push({ id: "link-email", group: "Links", label: "Send email", hint: contact.email, keywords: "mail contact", run: () => window.location.assign(`mailto:${contact.email}`) });
    }
    list.push({ id: "act-theme", group: "Actions", label: "Toggle theme", hint: "dark / light", keywords: "mode color", run: () => setTheme(!isDarkTheme()) });
    return list;
  }, [router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint} ${c.group} ${c.keywords ?? ""}`.toLowerCase().includes(q));
  }, [commands, query]);

  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));

  // Global shortcut + custom open event
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
    };
  }, [open, close]);

  // Keep the highlighted option scrolled into view
  useEffect(() => {
    document.getElementById(`${listId}-${activeIndex}`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, listId]);

  function runAt(i: number) {
    const cmd = results[i];
    if (!cmd) return;
    close();
    cmd.run();
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((activeIndex + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((activeIndex - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(results.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(activeIndex);
    }
  }

  // Group results while keeping each command's flat index for keyboard nav
  const groups: [string, { cmd: Command; index: number }[]][] = [];
  results.forEach((cmd, index) => {
    const last = groups[groups.length - 1];
    if (last && last[0] === cmd.group) last[1].push({ cmd, index });
    else groups.push([cmd.group, [{ cmd, index }]]);
  });

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onClick={(e) => {
        // click on the backdrop (the dialog element itself) closes it
        if (e.target === dialogRef.current) close();
      }}
      className="mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-xl border border-border bg-surface p-0 text-text shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-2 border-b border-border px-4">
        <span aria-hidden="true" className="font-mono text-accent">
          &gt;
        </span>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-activedescendant={results.length ? `${listId}-${activeIndex}` : undefined}
          aria-autocomplete="list"
          aria-label="Type a command or search"
          placeholder="Type a command or search…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          className="h-12 w-full bg-transparent font-mono text-sm outline-none placeholder:text-muted"
          autoComplete="off"
          spellCheck={false}
        />
        <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">Esc</kbd>
      </div>

      {results.length === 0 ? (
        <p className="px-3 py-8 text-center font-mono text-sm text-muted">No matching commands</p>
      ) : (
        <div id={listId} role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
          {groups.map(([group, items]) => (
            <div key={group} role="group" aria-labelledby={`${listId}-g-${group.replace(/\s+/g, "-")}`}>
              <div
                id={`${listId}-g-${group.replace(/\s+/g, "-")}`}
                className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-wider text-muted"
              >
                {group}
              </div>
              {items.map(({ cmd: c, index: i }) => {
                const selected = i === activeIndex;
                return (
                  <div
                    key={c.id}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={selected}
                    onMouseMove={() => setActive(i)}
                    onClick={() => runAt(i)}
                    className={[
                      "flex cursor-pointer items-center justify-between gap-4 rounded-md px-3 py-2 text-sm",
                      selected ? "bg-surface-2 text-text" : "text-muted",
                    ].join(" ")}
                  >
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className={`font-mono ${selected ? "text-accent" : "text-transparent"}`}>
                        ›
                      </span>
                      {c.label}
                    </span>
                    <span className="truncate font-mono text-xs text-muted">{c.hint}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-4 border-t border-border px-4 py-2 font-mono text-[11px] text-muted">
        <span>↑↓ navigate</span>
        <span>↵ open</span>
        <span>esc close</span>
      </div>
    </dialog>
  );
}
