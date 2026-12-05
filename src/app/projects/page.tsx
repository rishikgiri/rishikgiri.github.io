import { notFound } from "next/navigation";
import { hasProjects, person, projects } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ContactCta } from "@/components/sections/ContactCta";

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
      <PageHeader eyebrow="Projects" title="Selected work" intro="The problem, my role and the stack for each project." />
      <Container className="py-14 sm:py-20">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 0.05} className="h-full">
                <ProjectCard project={p} headingLevel="h2" />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
      <ContactCta />
    </>
  );
}
