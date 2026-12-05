import { experience, hasExperience } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function Timeline() {
  if (!hasExperience) return null;
  return (
    <section aria-labelledby="experience-title" className="pt-14">
      <h2 id="experience-title" className="text-2xl font-bold tracking-tight">
        Experience
      </h2>
      <ol className="relative mt-8 ml-2 border-l border-border">
        {experience.map((e, i) => (
          <li key={`${e.company}-${e.start}`} className="relative pb-10 pl-8 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-accent bg-bg" />
            <Reveal delay={i * 0.05}>
              <p className="text-sm font-medium text-accent">
                {e.start} — {e.end}
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                {e.role} <span className="font-normal text-muted">· {e.company}</span>
              </h3>
              {e.summary && <p className="mt-2 text-muted">{e.summary}</p>}
              {e.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
