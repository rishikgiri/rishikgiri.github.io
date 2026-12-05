import type { Project } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";

const linkLabels: Record<keyof Project["links"], string> = {
  live: "Live site",
  repo: "Source",
  caseStudy: "Case study",
};

export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const links = (Object.keys(linkLabels) as (keyof Project["links"])[]).filter((k) => project.links[k]);
  return (
    <article className="card card-hover flex h-full flex-col p-6">
      <H className="text-lg font-semibold">{project.title}</H>
      <dl className="mt-3 space-y-3 text-sm">
        {project.problem && (
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-accent">Problem</dt>
            <dd className="mt-1 text-muted">{project.problem}</dd>
          </div>
        )}
        {project.role && (
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-accent">My role</dt>
            <dd className="mt-1 text-muted">{project.role}</dd>
          </div>
        )}
      </dl>
      {project.stack.length > 0 && (
        <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-md bg-surface-2 px-2 py-0.5 text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>
      )}
      {links.length > 0 && (
        <p className="mt-auto flex flex-wrap gap-4 pt-5 text-sm font-medium">
          {links.map((k) => (
            <a
              key={k}
              href={project.links[k]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline"
            >
              {linkLabels[k]} <Icon name="arrow-up-right" className="size-3.5" /><span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          ))}
        </p>
      )}
    </article>
  );
}
