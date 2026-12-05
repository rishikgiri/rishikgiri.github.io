import { contact, hasEmail, person } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${person.name} on LinkedIn or GitHub.`,
  path: "/contact/",
});

type Channel = { label: string; value: string; href: string; external: boolean };

export default function ContactPage() {
  const channels: Channel[] = [
    ...(hasEmail ? [{ label: "Email", value: contact.email, href: `mailto:${contact.email}`, external: false }] : []),
    ...contact.socials.map((s) => ({ label: s.label, value: s.handle, href: s.href, external: true })),
  ];

  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        as="h1"
        comment="contact.sh"
        title="Contact"
        intro={`The quickest way to reach me is ${hasEmail ? "email or " : ""}LinkedIn. My code lives on GitHub.`}
      />
      <div className="max-w-2xl overflow-hidden rounded-lg border border-border bg-surface">
        <div className="border-b border-border bg-surface-2/60 px-4 py-2 font-mono text-xs text-muted">contact.sh</div>
        <div className="p-5 font-mono text-sm">
          <p className="text-muted">
            <span className="text-accent">$</span> ./contact.sh --list
          </p>
          <ul className="mt-4 space-y-2">
            {channels.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex flex-col gap-1 rounded-md border border-border bg-bg px-4 py-3 transition-colors hover:border-accent-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className="text-accent transition-transform motion-safe:group-hover:translate-x-0.5">
                      →
                    </span>
                    <span className="font-semibold text-text">{c.label}</span>
                  </span>
                  <span className="truncate pl-7 text-muted group-hover:text-accent-2 sm:pl-0">
                    {c.value}
                    {c.external && <span aria-hidden="true"> ↗</span>}
                  </span>
                  {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
