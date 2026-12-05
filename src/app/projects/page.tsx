import { notFound } from "next/navigation";
import { hasProjects, person, projects } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { NextFile } from "@/components/sections/NextFile";

export const metadata = pageMetadata({
  title: "Projects",
  description: `Selected projects by ${person.name}: the problem, the role and the stack.`,
  path: "/projects/",
});

export default function ProjectsPage() {
  // Hidden until real projects are added in src/data/profile.ts
  if (!hasProjects) notFound();
  return (
    <>
      <Container className="py-12 sm:py-16">
        <SectionHeading as="h1" comment="projects.md" title="Projects" />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 0.05} className="h-full">
                <ProjectCard project={p} headingLevel="h2" />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
      <NextFile href="/contact/" file="contact.sh" label="Contact" />
    </>
  );
}
