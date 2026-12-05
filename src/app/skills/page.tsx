import { hasProjects, person, skillGroups } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { NextFile } from "@/components/sections/NextFile";

export const metadata = pageMetadata({
  title: "Skills",
  description: `${person.name}'s skills: Adobe Commerce, Magento 2, Adobe App Builder, Edge Delivery Services, PHP, JavaScript, GraphQL, Docker, AWS, Redis and AI tools.`,
  path: "/skills/",
});

export default function SkillsPage() {
  const groups = skillGroups.filter((g) => g.items.length > 0);
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="Skills & tech stack"
        intro="Grouped by where I use them: the platforms, languages, infrastructure and AI tools behind my work."
      />
      <Container className="py-14 sm:py-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {groups.map((g, i) => (
            <li key={g.key}>
              <Reveal delay={i * 0.05} className="h-full">
                <section className="card card-hover h-full p-6" aria-labelledby={`skills-${g.key}`}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-gradient-to-br from-accent/15 to-accent-2/15 text-accent ring-1 ring-accent/20">
                      <Icon name={g.icon} className="size-5" />
                    </span>
                    <h2 id={`skills-${g.key}`} className="text-lg font-semibold">
                      {g.title}
                    </h2>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className="rounded-lg border border-border bg-bg px-3 py-1.5 text-sm transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
      {hasProjects ? <NextFile href="/projects/" label="Projects" /> : <NextFile href="/contact/" label="Get in touch" />}
    </>
  );
}
