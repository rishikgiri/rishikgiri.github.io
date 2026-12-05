import Link from "next/link";
import { person } from "@/data/profile";
import { EditorTabs } from "./EditorTabs";
import { ThemeToggle } from "./ThemeToggle";
import { PaletteButton } from "@/components/PaletteButton";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur supports-[backdrop-filter]:bg-surface/75">
      <div className="mx-auto flex max-w-6xl items-stretch">
        <Link
          href="/"
          className="hidden shrink-0 items-center gap-2 border-r border-border px-4 font-mono text-sm text-muted hover:text-text md:flex"
        >
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span>~/{person.username}</span>
        </Link>
        <EditorTabs />
        <div className="flex shrink-0 items-center gap-2 border-l border-border px-2 sm:px-3">
          <PaletteButton />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
