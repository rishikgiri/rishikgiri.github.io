import { contact, hasEmail, person } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border bg-surface font-mono text-xs text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            main
          </span>
          <span>UTF-8</span>
          <span>TypeScript</span>
          <span>
            © {year} {person.name}
          </span>
        </p>
        <ul className="flex flex-wrap gap-4">
          {contact.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent-2 hover:underline">
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          {hasEmail && (
            <li>
              <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:text-accent-2 hover:underline">
                Email
              </a>
            </li>
          )}
        </ul>
      </div>
    </footer>
  );
}
