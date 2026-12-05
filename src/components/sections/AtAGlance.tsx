import { certifications, contact, focusAreas, person } from "@/data/profile";
import { Icon, socialIcon } from "@/components/ui/Icon";
import { initials } from "@/components/layout/Header";

/** Profile summary card for the About page. */
export function AtAGlance() {
  const cert = certifications[0];
  return (
    <aside aria-label="At a glance" className="card overflow-hidden lg:sticky lg:top-24">
      <div className="relative h-24 bg-gradient-to-br from-accent/30 via-accent-2/20 to-transparent" />
      <div className="-mt-12 px-6 pb-6">
        {person.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={person.avatar} alt="" className="size-20 rounded-2xl border-4 border-surface object-cover" />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-20 place-items-center rounded-2xl border-4 border-surface bg-gradient-to-br from-accent to-accent-2 text-2xl font-bold text-on-accent"
          >
            {initials(person.name)}
          </span>
        )}
        <p className="mt-4 text-lg font-semibold">{person.name}</p>
        <p className="text-sm text-muted">{person.role}</p>

        <dl className="mt-6 space-y-4 border-t border-border pt-6 text-sm">
          {person.location && (
            <div className="flex items-start gap-3">
              <Icon name="map-pin" className="mt-0.5 size-4 shrink-0 text-accent" />
              <div>
                <dt className="sr-only">Location</dt>
                <dd>{person.location}</dd>
              </div>
            </div>
          )}
          {cert && (
            <div className="flex items-start gap-3">
              <Icon name="award" className="mt-0.5 size-4 shrink-0 text-accent" />
              <div>
                <dt className="sr-only">Certification</dt>
                <dd>{cert.name}</dd>
              </div>
            </div>
          )}
          <div className="flex items-start gap-3">
            <Icon name="target" className="mt-0.5 size-4 shrink-0 text-accent" />
            <div>
              <dt className="sr-only">Focus</dt>
              <dd className="flex flex-wrap gap-1.5">
                {focusAreas.map((f) => (
                  <span key={f.title} className="rounded-md bg-surface-2 px-2 py-0.5 text-xs text-muted">
                    {f.title}
                  </span>
                ))}
              </dd>
            </div>
          </div>
        </dl>

        <ul className="mt-6 flex gap-2">
          {contact.socials.map((s) => (
            <li key={s.href} className="flex-1">
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center gap-2 rounded-lg border border-border text-sm font-medium text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Icon name={socialIcon(s.label)} className="size-4" />
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        {person.resume && (
          <a
            href={person.resume}
            className="mt-2 flex h-10 items-center justify-center gap-2 rounded-lg bg-accent text-sm font-semibold text-on-accent"
          >
            <Icon name="download" className="size-4" /> Download résumé
          </a>
        )}
      </div>
    </aside>
  );
}
