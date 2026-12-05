import type { ReactNode } from "react";

/** A card that looks like a small editor pane with a file-name header. */
export function FileCard({ file, children, className = "", as: Tag = "div" }: { file: string; children: ReactNode; className?: string; as?: "div" | "article" | "li" }) {
  return (
    <Tag
      className={`group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all duration-200 hover:border-accent-2/60 motion-safe:hover:-translate-y-1 hover:shadow-[0_8px_30px_-12px_color-mix(in_srgb,var(--accent-2)_35%,transparent)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-2/60 px-4 py-2 font-mono text-xs text-muted">
        <span aria-hidden="true" className="size-2 rounded-full bg-accent/80 transition-colors group-hover:bg-accent" />
        {file}
      </div>
      <div className="flex flex-1 flex-col p-5">{children}</div>
    </Tag>
  );
}
