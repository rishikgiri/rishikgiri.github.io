import { person, summary } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { AtAGlance } from "@/components/sections/AtAGlance";
import { Timeline } from "@/components/sections/Timeline";
import { Certification } from "@/components/sections/Certification";
import { HowIWork } from "@/components/sections/HowIWork";
import { NextFile } from "@/components/sections/NextFile";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${person.name}, ${person.role} working on Adobe Commerce, Edge Delivery Services storefronts, App Builder and AI.`,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About me" title={`Hi, I'm ${person.name.split(" ")[0]}.`} intro={person.tagline} />
      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div className="min-w-0">
            {summary.length > 0 && (
              <div className="space-y-5 text-lg leading-relaxed text-text/90 first:[&>p]:text-xl first:[&>p]:font-medium first:[&>p]:text-text">
                {summary.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            )}
            <Timeline />
            <Certification />
          </div>
          <AtAGlance />
        </div>
        <HowIWork inContainer={false} />
      </Container>
      <NextFile href="/skills/" label="Skills & tech stack" />
    </>
  );
}
