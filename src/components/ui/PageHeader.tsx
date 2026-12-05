import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

/** Top-of-page header for inner pages: soft glow + h1. */
export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="glow pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />
      <Container className="relative pb-2 pt-14 sm:pt-20">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
      </Container>
    </div>
  );
}
