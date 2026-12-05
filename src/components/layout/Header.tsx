import Link from "next/link";
import { person } from "@/data/profile";
import { NavLinks, MobileMenu } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import { PaletteButton } from "@/components/PaletteButton";
import { Button } from "@/components/ui/Button";

export function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/65">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label={`${person.name}, home`}>
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-sm font-bold text-on-accent shadow-[0_6px_18px_-8px_var(--accent)] transition-transform motion-safe:group-hover:rotate-[-6deg]"
          >
            {initials(person.name)}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold">{person.name}</span>
            <span className="text-xs text-muted">{person.role}</span>
          </span>
        </Link>

        <div className="flex flex-1 justify-center">
          <NavLinks />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <PaletteButton />
          <ThemeToggle />
          <span className="hidden lg:block">
            <Button href="/contact/" className="h-9 px-4">
              Let&apos;s talk
            </Button>
          </span>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
