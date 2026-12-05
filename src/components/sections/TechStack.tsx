import Link from "next/link";
import { skillGroups } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Compact tech-stack overview for the home page. */
export function TechStack() {
  const groups = skillGroups.filter((g) => g.items.length > 0);
  if (groups.length === 0) return null;
  return (
    <section aria-labelledby="stack-title" className="border-y border-border bg-surface/50 py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="stack-title"
          eyebrow="Tech stack"
          title="Tools I work with every day"
          intro="The platforms, languages and infrastructure behind the stores I build."
        />
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.key} delay={i * 0.04}>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-text">
                <Icon name={g.icon} className="size-4 text-accent" />
                {g.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent/50 hover:text-text"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="mt-10">
          <Link href="/skills/" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            See all skills
            <Icon name="arrow-right" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
          </Link>
        </p>
      </Container>
    </section>
  );
}
