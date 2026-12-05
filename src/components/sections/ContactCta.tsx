import { contact, hasEmail } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

/** Closing call-to-action band shown at the bottom of pages. */
export function ContactCta() {
  const linkedin = contact.socials.find((s) => s.label.toLowerCase() === "linkedin");
  return (
    <Container className="py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-12 text-center shadow-[var(--shadow)] sm:px-12 sm:py-16">
        <div aria-hidden="true" className="glow pointer-events-none absolute inset-0 opacity-90" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something <span className="text-gradient">great</span> together
          </h2>
          <p className="mt-4 text-lg text-muted">
            Happy to talk about Adobe Commerce architecture, EDS storefronts, App Builder integrations or AI in e-commerce.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {hasEmail ? (
              <Button href={`mailto:${contact.email}`} plain>
                <Icon name="mail" className="size-4" /> Email me
              </Button>
            ) : (
              <Button href="/contact/">
                Get in touch <Icon name="arrow-right" className="size-4" />
              </Button>
            )}
            {linkedin && (
              <Button href={linkedin.href} variant="secondary" external>
                <Icon name="linkedin" className="size-4" /> Connect on LinkedIn
              </Button>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
