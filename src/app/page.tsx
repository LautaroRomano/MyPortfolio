import { PortfolioGsapEffects } from "@/components/effects/PortfolioGsapEffects";
import { PortfolioFooter } from "@/components/layout/PortfolioFooter";
import { PortfolioNav } from "@/components/layout/PortfolioNav";
import { SkipLink } from "@/components/layout/SkipLink";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { GitHubStatsSection } from "@/components/sections/GitHubStatsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { NowSection } from "@/components/sections/NowSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { navItems, site } from "@/content/portfolio";

export default function Home() {
  return (
    <>
      <SkipLink />
      <PortfolioNav items={navItems} brand={site.name} />
      <HeroSection />

      <main id="main-content">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <GitHubStatsSection />
        <NowSection />
        <EducationSection />
        <ContactSection />
      </main>

      <PortfolioFooter />
      <PortfolioGsapEffects />
    </>
  );
}
