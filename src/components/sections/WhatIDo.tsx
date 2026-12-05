import { focusAreas } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { FileCard } from "@/components/ui/FileCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhatIDo() {
  if (focusAreas.length === 0) return null;
  return (
    <section id="what-i-do" aria-labelledby="what-i-do-title" className="scroll-mt-20 py-12 sm:py-16">
      <Container>
        <SectionHeading id="what-i-do-title" comment="what-i-do" title="What I do" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6">
          {focusAreas.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <FileCard file={f.file}>
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-muted">{f.description}</p>
                </FileCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
