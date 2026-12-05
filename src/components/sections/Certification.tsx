import { certifications } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certification() {
  const certs = certifications.filter((c) => c.name.trim());
  if (certs.length === 0) return null;
  return (
    <section id="certification" aria-labelledby="certification-title" className="scroll-mt-20 py-12">
      <SectionHeading id="certification-title" comment="certification" title="Certification" />
      <ul className="grid gap-4 sm:grid-cols-2">
        {certs.map((c) => (
          <li
            key={c.name}
            className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent/60"
          >
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-md border border-accent/40 bg-accent/10 font-mono text-accent">
              ✓
            </span>
            <div>
              <h3 className="font-semibold">{c.name}</h3>
              <p className="mt-1 font-mono text-xs text-muted">
                {c.issuer}
                {c.year && ` · ${c.year}`}
              </p>
              {c.credentialUrl && (
                <a
                  href={c.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-mono text-sm text-accent-2 underline-offset-4 hover:underline"
                >
                  Verify credential ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
