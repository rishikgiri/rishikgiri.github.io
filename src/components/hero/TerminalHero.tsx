import { certifications, contact, focusAreas, hasProjects, person } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon, socialIcon } from "@/components/ui/Icon";

/**
 * Home hero: headline + CTAs on the left, a terminal card on the right.
 * The terminal's typing and line-by-line output are pure CSS (globals.css),
 * so they start on first paint and reduced-motion users see the final state.
 */
export function TerminalHero() {
  const cert = certifications[0];
  const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
  const q = (v: string) => <span className="text-[#a5d6a7]">&quot;{v}&quot;</span>;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="glow pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
      />
      <Container className="relative grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24 lg:pt-24">
        {/* Left: intro */}
        <div className="term-line" style={d(0)}>
          {cert && (
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs font-medium text-muted shadow-[var(--shadow)]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {cert.name}
            </p>
          )}

          <h1 id="hero-title" className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{person.name}</span>
          </h1>
          <p className="mt-3 font-mono text-sm font-medium uppercase tracking-[0.16em] text-muted">{person.role}</p>

          <p className="mt-6 max-w-xl text-xl font-medium leading-snug text-text sm:text-2xl">{person.headline}</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{person.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/contact/">
              Get in touch
              <Icon name="arrow-right" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Button>
            <Button href={hasProjects ? "/projects/" : "/about/"} variant="secondary">
              {hasProjects ? "View projects" : "More about me"}
            </Button>
            {person.resume && (
              <Button href={person.resume} variant="ghost" plain>
                <Icon name="download" className="size-4" /> Résumé
              </Button>
            )}
          </div>

          <ul aria-label="Profiles" className="mt-8 flex items-center gap-2">
            {contact.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Icon name={socialIcon(s.label)} className="size-[18px]" />
                  <span className="sr-only">
                    {s.label} (opens in a new tab)
                  </span>
                </a>
              </li>
            ))}
            {person.location && (
              <li className="ml-3 inline-flex items-center gap-1.5 text-sm text-muted">
                <Icon name="map-pin" className="size-4" /> {person.location}
              </li>
            )}
          </ul>
        </div>

        {/* Right: terminal card (always dark, like a real terminal) */}
        <div className="relative" aria-hidden="true">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/25 via-transparent to-accent-2/25 blur-2xl" />
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1323] text-[#d7deea] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="flex gap-1.5">
                <span className="size-3 rounded-full bg-[#ff5f57]" />
                <span className="size-3 rounded-full bg-[#febc2e]" />
                <span className="size-3 rounded-full bg-[#28c840]" />
              </span>
              <p className="flex-1 truncate text-center font-mono text-xs text-white/50">{person.username} — zsh</p>
              <span className="w-12" />
            </div>
            <div className="px-5 py-6 font-mono text-[13px] leading-relaxed sm:px-6 sm:text-sm">
              <p>
                <span className="text-[#7ee787]">➜</span> <span className="text-[#79c0ff]">~</span>{" "}
                <span className="type-cmd">whoami</span>
                <span className="caret-cmd ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-white/80" />
              </p>
              <div className="mt-3 space-y-0.5">
                <p className="term-line" style={d(1.0)}>
                  <span className="text-[#ff7b72]">const</span> <span className="text-[#79c0ff]">me</span> = {"{"}
                </p>
                <p className="term-line pl-4" style={d(1.1)}>
                  name: {q(person.name)},
                </p>
                <p className="term-line pl-4" style={d(1.2)}>
                  role: {q(person.role)},
                </p>
                <p className="term-line pl-4" style={d(1.3)}>
                  focus: [
                </p>
                {focusAreas.map((f, i) => (
                  <p key={f.title} className="term-line pl-8" style={d(1.4 + i * 0.1)}>
                    {q(f.title)},
                  </p>
                ))}
                <p className="term-line pl-4" style={d(1.4 + focusAreas.length * 0.1)}>
                  ],
                </p>
                {cert && (
                  <p className="term-line pl-4" style={d(1.5 + focusAreas.length * 0.1)}>
                    certified: <span className="text-[#79c0ff]">true</span>,
                  </p>
                )}
                <p className="term-line" style={d(1.6 + focusAreas.length * 0.1)}>
                  {"};"}
                </p>
              </div>
              <p className="term-line mt-4 text-white/50" style={d(1.8 + focusAreas.length * 0.1)}>
                <span className="text-[#7ee787]">➜</span> <span className="text-[#79c0ff]">~</span>{" "}
                <span className="caret inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-white/70" />
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
