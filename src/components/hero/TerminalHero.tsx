import { certifications, hasProjects, person } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * Server-rendered terminal. The "whoami" typing and line-by-line output are
 * pure CSS (see globals.css), so they start on first paint without waiting for
 * JavaScript, and reduced-motion users see the final state immediately.
 */
export function TerminalHero() {
  const cert = certifications[0];
  const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <Container className="relative pb-4 pt-10 sm:pb-8 sm:pt-16 lg:pt-20">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-border bg-surface shadow-[0_24px_80px_-32px_rgba(0,0,0,0.6)]">
          {/* title bar */}
          <div className="flex items-center gap-3 border-b border-border bg-surface-2/70 px-4 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
            </span>
            <p className="flex-1 truncate text-center font-mono text-xs text-muted">{person.username}@portfolio: ~</p>
            <span aria-hidden="true" className="w-12" />
          </div>

          {/* body */}
          <div className="px-5 py-6 font-mono text-sm leading-relaxed sm:px-8 sm:py-8 sm:text-base">
            <p>
              <span className="text-accent">➜</span> <span className="text-accent-2">~</span>{" "}
              <span className="type-cmd">whoami</span>
              <span aria-hidden="true" className="caret-cmd ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-text" />
            </p>

            <div className="mt-4 space-y-2">
              <h1 id="hero-title" className="term-line text-3xl font-bold leading-tight tracking-tight text-text sm:text-5xl" style={d(1.0)}>
                {person.name}
              </h1>
              <p className="term-line text-lg text-accent sm:text-xl" style={d(1.15)}>
                {person.role}
              </p>
              <p className="term-line text-muted" style={d(1.3)}>
                <span className="text-muted/80"># </span>
                {person.focus}
              </p>
              {cert && (
                <p className="term-line text-muted" style={d(1.45)}>
                  <span className="text-accent">✓</span> {cert.name}
                </p>
              )}
            </div>

            <div className="term-line mt-8 flex flex-wrap gap-3" style={d(1.6)}>
              {hasProjects && <Button href="/projects/">View Projects</Button>}
              <Button href="/contact/" variant={hasProjects ? "secondary" : "primary"}>
                Contact Me
              </Button>
            </div>

            <p className="term-line mt-8 text-xs text-muted" style={d(1.75)}>
              <span className="text-accent">➜</span> <span className="text-accent-2">~</span>{" "}
              <span aria-hidden="true" className="caret inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-text/80" />
              <span className="ml-2 hidden sm:inline">
                press <kbd className="rounded border border-border px-1">Ctrl</kbd>/<kbd className="rounded border border-border px-1">⌘</kbd>+
                <kbd className="rounded border border-border px-1">K</kbd> to jump anywhere
              </span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
