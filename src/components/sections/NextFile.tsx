import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

/** "Next page" link at the bottom of an inner page. */
export function NextFile({ href, label }: { href: string; label: string }) {
  return (
    <Container className="pt-4">
      <Link
        href={href}
        className="card card-hover group flex items-center justify-between px-6 py-5"
      >
        <span>
          <span className="block text-xs font-medium uppercase tracking-wider text-muted">Next</span>
          <span className="mt-1 block text-lg font-semibold">{label}</span>
        </span>
        <span className="grid size-10 place-items-center rounded-full bg-accent/10 text-accent transition-transform motion-safe:group-hover:translate-x-1">
          <Icon name="arrow-right" className="size-5" />
        </span>
      </Link>
    </Container>
  );
}
