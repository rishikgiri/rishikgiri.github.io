import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "404 — Not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-lg border border-border bg-surface">
        <div className="border-b border-border bg-surface-2/60 px-4 py-2 font-mono text-xs text-muted">bash</div>
        <div className="p-6 font-mono text-sm">
          <p>
            <span className="text-accent">➜</span> <span className="text-accent-2">~</span> cd ./this-page
          </p>
          <h1 className="mt-3 text-base font-normal text-danger">bash: cd: this-page: No such file or directory (404)</h1>
          <div className="mt-6">
            <Button href="/">cd ~</Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
