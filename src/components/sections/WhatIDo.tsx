import { focusAreas } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhatIDo() {
  if (focusAreas.length === 0) return null;
  return (
    <section id="what-i-do" aria-labelledby="what-i-do-title" className="scroll-mt-20 py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="what-i-do-title"
          eyebrow="What I do"
          title="End-to-end Adobe Commerce expertise"
          intro="From platform architecture to the storefront your customers see — and the integrations that hold it all together."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {focusAreas.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <article className="card card-hover flex h-full flex-col p-6 sm:p-7">
                  <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-accent/15 to-accent-2/15 text-accent ring-1 ring-accent/20">
                    <Icon name={f.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{f.description}</p>
                  {f.points.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
                      {f.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
