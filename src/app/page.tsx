import { TerminalHero } from "@/components/hero/TerminalHero";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { TechStack } from "@/components/sections/TechStack";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HowIWork } from "@/components/sections/HowIWork";
import { ContactCta } from "@/components/sections/ContactCta";

export default function HomePage() {
  return (
    <>
      <TerminalHero />
      <WhatIDo />
      <TechStack />
      <FeaturedProjects />
      <HowIWork />
      <ContactCta />
    </>
  );
}
