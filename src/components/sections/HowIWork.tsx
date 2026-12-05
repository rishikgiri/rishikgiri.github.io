import { principles } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowIWork({ inContainer = true }: { inContainer?: boolean }) {
  if (principles.length === 0) return null;
  const body = (
    <>
      <SectionHeading id="how-title" eyebrow="How I work" title="Principles I lead with" />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 0.06} className="h-full">
              <div className="card h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <span aria-hidden="true" className="font-mono text-sm text-muted/60">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  );
  return (
    <section aria-labelledby="how-title" className="py-16 sm:py-24">
      {inContainer ? <Container>{body}</Container> : body}
    </section>
  );
}
