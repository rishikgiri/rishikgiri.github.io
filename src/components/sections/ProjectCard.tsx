import type { Project } from "@/data/profile";
import { FileCard } from "@/components/ui/FileCard";

const linkLabels: Record<keyof Project["links"], string> = {
  live: "Live site",
  repo: "Source",
  caseStudy: "Case study",
};

export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const links = (Object.keys(linkLabels) as (keyof Project["links"])[]).filter((k) => project.links[k]);
  return (
    <FileCard file={`${project.slug}.md`} as="article">
      <H className="text-lg font-semibold">{project.title}</H>
      <dl className="mt-3 space-y-3 text-sm">
        {project.problem && (
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-accent-2">Problem</dt>
            <dd className="mt-1 text-muted">{project.problem}</dd>
          </div>
        )}
        {project.role && (
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-accent-2">My role</dt>
            <dd className="mt-1 text-muted">{project.role}</dd>
          </div>
        )}
      </dl>
      {project.stack.length > 0 && (
        <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>
      )}
      {links.length > 0 && (
        <p className="mt-auto flex flex-wrap gap-4 pt-5 font-mono text-sm">
          {links.map((k) => (
            <a
              key={k}
              href={project.links[k]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              {linkLabels[k]} ↗<span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          ))}
        </p>
      )}
    </FileCard>
  );
}
