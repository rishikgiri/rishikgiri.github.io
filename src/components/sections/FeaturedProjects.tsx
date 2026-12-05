import Link from "next/link";
import { featuredProjects } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  if (featuredProjects.length === 0) return null;
  return (
    <section id="featured" aria-labelledby="featured-title" className="scroll-mt-20 py-16 sm:py-24">
      <Container>
        <SectionHeading id="featured-title" eyebrow="Projects" title="Featured work" />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {featuredProjects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 0.06} className="h-full">
                <ProjectCard project={p} />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/projects/" className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            View all projects →
          </Link>
        </p>
      </Container>
    </section>
  );
}
