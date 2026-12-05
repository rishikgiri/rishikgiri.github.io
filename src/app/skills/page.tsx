import { person, skillGroups } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FileCard } from "@/components/ui/FileCard";
import { Reveal } from "@/components/ui/Reveal";
import { NextFile } from "@/components/sections/NextFile";
import { hasProjects } from "@/data/profile";

export const metadata = pageMetadata({
  title: "Skills",
  description: `${person.name}'s skills: Adobe Commerce, Magento 2, Adobe App Builder, Edge Delivery Services, JavaScript, PHP, SQL, Node.js and more.`,
  path: "/skills/",
});

export default function SkillsPage() {
  const groups = skillGroups.filter((g) => g.items.length > 0);
  return (
    <>
      <Container className="py-12 sm:py-16">
        <SectionHeading as="h1" comment="skills.json" title="Skills" intro="Grouped by where I use them — no progress bars, just the stack." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {groups.map((g, i) => (
            <li key={g.key}>
              <Reveal delay={i * 0.05} className="h-full">
                <FileCard file={`skills.json › ${g.key}`}>
                  <h2 className="text-lg font-semibold">{g.title}</h2>
                  <p aria-hidden="true" className="mt-3 font-mono text-sm text-muted">
                    <span className="text-accent-2">&quot;{g.key}&quot;</span>: [
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2 pl-4">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[13px] text-text transition-colors hover:border-accent hover:text-accent"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p aria-hidden="true" className="mt-2 font-mono text-sm text-muted">
                    ]
                  </p>
                </FileCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
      {hasProjects ? (
        <NextFile href="/projects/" file="projects.md" label="Projects" />
      ) : (
        <NextFile href="/contact/" file="contact.sh" label="Contact" />
      )}
    </>
  );
}
