type Props = {
  /** Comment-style eyebrow, e.g. "what-i-do" */
  comment: string;
  title: string;
  id?: string;
  as?: "h1" | "h2";
  intro?: string;
};

export function SectionHeading({ comment, title, id, as: Tag = "h2", intro }: Props) {
  return (
    <div className="mb-8 sm:mb-10">
      <p aria-hidden="true" className="mb-2 font-mono text-sm text-muted">
        <span className="text-accent">{"//"}</span> {comment}
      </p>
      <Tag id={id} className="text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </Tag>
      {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
    </div>
  );
}
