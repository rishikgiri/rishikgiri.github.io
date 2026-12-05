import Link from "next/link";
import { Container } from "@/components/ui/Container";

/** "Open next file" call-to-action at the bottom of a page. */
export function NextFile({ href, file, label }: { href: string; file: string; label: string }) {
  return (
    <Container className="pt-8">
      <Link
        href={href}
        className="group flex items-center justify-between rounded-lg border border-dashed border-border px-5 py-4 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-text"
      >
        <span>
          <span className="text-accent">$</span> open {file}
          <span className="sr-only"> — {label}</span>
        </span>
        <span aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1">
          →
        </span>
      </Link>
    </Container>
  );
}
