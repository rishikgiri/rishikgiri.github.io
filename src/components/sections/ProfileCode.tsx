import { certifications, focusAreas, person } from "@/data/profile";

/** A small, decorative-but-readable TypeScript object describing the profile. */
export function ProfileCode() {
  const cert = certifications[0];
  const s = (v: string) => <span className="text-accent">&quot;{v}&quot;</span>;
  const k = (v: string) => <span className="text-accent-2">{v}</span>;
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-surface">
      <figcaption className="border-b border-border bg-surface-2/60 px-4 py-2 font-mono text-xs text-muted">about.ts</figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
        <code>
          <span className="text-warn">const</span> {k("me")} = {"{"}
          {"\n"}  name: {s(person.name)},
          {"\n"}  role: {s(person.role)},
          {person.location && (
            <>
              {"\n"}  location: {s(person.location)},
            </>
          )}
          {cert && (
            <>
              {"\n"}  certified: {s(cert.name)},
            </>
          )}
          {"\n"}  focus: [
          {focusAreas.map((f) => (
            <span key={f.title}>
              {"\n"}    {s(f.title)},
            </span>
          ))}
          {"\n"}  ],
          {"\n"}
          {"}"};
        </code>
      </pre>
    </figure>
  );
}
