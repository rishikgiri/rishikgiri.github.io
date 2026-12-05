import Link from "next/link";
import { featuredProjects } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  if (featuredProjects.length === 0) return null;
  return (
    <section id="featured" aria-labelledby="featured-title" className="scroll-mt-20 py-12 sm:py-16">
      <Container>
        <SectionHeading id="featured-title" comment="featured" title="Featured projects" />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {featuredProjects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 0.06} className="h-full">
                <ProjectCard project={p} />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-mono text-sm">
          <Link href="/projects/" className="text-accent-2 underline-offset-4 hover:underline">
            cat projects.md →
          </Link>
        </p>
      </Container>
    </section>
  );
}
