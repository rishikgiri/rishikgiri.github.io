"use client";

import { useSyncExternalStore } from "react";
import { openPalette } from "@/lib/palette";

const noop = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export function PaletteButton() {
  const mac = useSyncExternalStore(noop, isMac, () => false);
  return (
    <button
      type="button"
      onClick={openPalette}
      aria-label="Open command palette"
      aria-keyshortcuts="Control+K Meta+K"
      className="flex h-9 items-center gap-2 rounded-lg border border-border px-2.5 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-text"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <kbd className="hidden font-mono sm:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
}
