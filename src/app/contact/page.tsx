import { contact, hasEmail, person } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Icon, socialIcon, type IconName } from "@/components/ui/Icon";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${person.name} on LinkedIn or GitHub.`,
  path: "/contact/",
});

type Channel = { label: string; value: string; href: string; external: boolean; icon: IconName; hint: string };

const hints: Record<string, string> = {
  linkedin: "Best for professional enquiries and connecting",
  github: "Code, experiments and open-source work",
};

export default function ContactPage() {
  const channels: Channel[] = [
    ...(hasEmail
      ? [{ label: "Email", value: contact.email, href: `mailto:${contact.email}`, external: false, icon: "mail" as const, hint: "I usually reply within a couple of days" }]
      : []),
    ...contact.socials.map((s) => ({
      label: s.label,
      value: `@${s.handle}`,
      href: s.href,
      external: true,
      icon: socialIcon(s.label),
      hint: hints[s.label.toLowerCase()] ?? "",
    })),
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        intro={`Working on an Adobe Commerce project, an EDS storefront or an App Builder integration? The quickest way to reach me is ${hasEmail ? "email or " : ""}LinkedIn.`}
      />
      <Container className="py-14 sm:py-20">
        <ul className="grid gap-5 md:grid-cols-2">
          {channels.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="card card-hover group flex h-full items-center gap-5 p-6"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent/15 to-accent-2/15 text-accent ring-1 ring-accent/20">
                  <Icon name={c.icon} className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold">{c.label}</span>
                  <span className="block truncate text-sm text-accent">{c.value}</span>
                  {c.hint && <span className="mt-1 block text-sm text-muted">{c.hint}</span>}
                </span>
                <Icon
                  name={c.external ? "arrow-up-right" : "arrow-right"}
                  className="size-5 shrink-0 text-muted transition-transform group-hover:text-accent motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
                {c.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>

        <div className="card mt-10 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
            <Icon name="sparkles" className="size-6" />
          </span>
          <div>
            <h2 className="text-lg font-semibold">Happy to talk about</h2>
            <p className="mt-1 text-muted">
              Adobe Commerce architecture · Headless storefronts with EDS · App Builder integrations · Performance · AI in e-commerce
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
