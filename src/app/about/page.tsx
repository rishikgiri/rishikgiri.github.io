import { person, summary } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProfileCode } from "@/components/sections/ProfileCode";
import { Timeline } from "@/components/sections/Timeline";
import { Certification } from "@/components/sections/Certification";
import { NextFile } from "@/components/sections/NextFile";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${person.name}, ${person.role} working on Adobe Commerce, Edge Delivery Services storefronts, App Builder and AI.`,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <Container className="py-12 sm:py-16">
        <SectionHeading as="h1" comment="about.ts" title="About" />
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          {summary.length > 0 && (
            <div className="space-y-4 text-lg leading-relaxed text-text/90">
              {summary.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          )}
          <ProfileCode />
        </div>
        <Timeline />
        <Certification />
      </Container>
      <NextFile href="/skills/" file="skills.json" label="Skills" />
    </>
  );
}
