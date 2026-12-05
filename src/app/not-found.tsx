import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "404 — Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="glow pointer-events-none absolute inset-0" />
      <Container className="relative py-24 text-center sm:py-32">
        <p className="text-gradient font-mono text-7xl font-extrabold sm:text-8xl">404</p>
        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">This page doesn&apos;t exist</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">
          The link may be broken or the page may have moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">
            <Icon name="arrow-right" className="size-4 rotate-180" /> Back to home
          </Button>
          <Button href="/contact/" variant="secondary">
            Contact me
          </Button>
        </div>
      </Container>
    </div>
  );
}
