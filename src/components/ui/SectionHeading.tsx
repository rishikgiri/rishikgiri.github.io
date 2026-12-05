type Props = {
  /** Small label above the title, e.g. "Services" */
  eyebrow: string;
  title: string;
  id?: string;
  as?: "h1" | "h2";
  intro?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, id, as: Tag = "h2", intro, align = "left" }: Props) {
  const center = align === "center";
  return (
    <div className={`mb-10 sm:mb-12 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
        <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
        {eyebrow}
      </p>
      <Tag id={id} className={`font-bold tracking-tight ${Tag === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}>
        {title}
      </Tag>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
