import HeroSection from "@/components/sections/HeroSection";
import AIIntroSection from "@/components/sections/AIIntroSection";
import AboutSection from "@/components/sections/AboutSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import StartupSection from "@/components/sections/StartupSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import GitHubSection from "@/components/sections/GitHubSection";
import SkillsSection from "@/components/sections/SkillsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import CurrentWorkSection from "@/components/sections/CurrentWorkSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import ParticleBackground from "@/components/ParticleBackground";

export default function Home() {
  return (
    <>
      <ParticleBackground />
      <div className="relative z-10 flex flex-col">
        <HeroSection />
        <AIIntroSection />
        
        {/* Decorative divider */}
        <div className="section-divider" />
        
        <AboutSection />
        <AchievementsSection />
        <ExperienceSection />
        
        {/* Decorative divider */}
        <div className="section-divider" />
        
        <StartupSection />
        <ProjectsSection />
        <GitHubSection />
        
        {/* Decorative divider */}
        <div className="section-divider" />
        
        <SkillsSection />
        <CertificationsSection />
        <CurrentWorkSection />
        
        {/* Decorative divider */}
        <div className="section-divider" />
        
        <TestimonialsSection />
        <ContactSection />
      </div>
    </>
  );
}
