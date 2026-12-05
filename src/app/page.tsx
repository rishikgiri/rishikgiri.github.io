import { TerminalHero } from "@/components/hero/TerminalHero";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { NextFile } from "@/components/sections/NextFile";

export default function HomePage() {
  return (
    <>
      <TerminalHero />
      <WhatIDo />
      <FeaturedProjects />
      <NextFile href="/about/" file="about.ts" label="About me" />
    </>
  );
}
