import { certifications } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";

export function Certification() {
  const certs = certifications.filter((c) => c.name.trim());
  if (certs.length === 0) return null;
  return (
    <section id="certification" aria-labelledby="certification-title" className="scroll-mt-20 pt-14">
      <h2 id="certification-title" className="text-2xl font-bold tracking-tight">
        Certification
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {certs.map((c) => (
          <li key={c.name} className="card card-hover flex items-start gap-4 p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#eb1000]/10 text-[#eb1000] ring-1 ring-[#eb1000]/20 dark:text-[#ff6b5b]">
              <Icon name="award" className="size-6" />
            </span>
            <div>
              <h3 className="font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-muted">
                {c.issuer}
                {c.year && ` · ${c.year}`}
              </p>
              {c.credentialUrl && (
                <a
                  href={c.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  Verify credential <Icon name="arrow-up-right" className="size-3.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
