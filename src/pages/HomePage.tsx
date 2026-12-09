import { ApproachSection } from "@/sections/ApproachSection";
import { ContactCtaSection } from "@/sections/ContactCtaSection";
import { HeroSection } from "@/sections/HeroSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { ProjectsPreviewSection } from "@/sections/ProjectsPreviewSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { usePageTitle } from "@/hooks/usePageTitle";

export function HomePage() {
  usePageTitle();

  return (
    <>
      <HeroSection />
      <ApproachSection />
      <ProcessSection />
      <ProjectsPreviewSection />
      <SkillsSection />
      <ContactCtaSection />
    </>
  );
}
