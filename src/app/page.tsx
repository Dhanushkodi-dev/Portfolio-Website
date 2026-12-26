import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectSection } from "@/components/ProjectSection";
import { BannerSection } from "@/components/BannerSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="relative bg-[#060b11] min-h-screen selection:bg-cyan-500/30 selection:text-white">
      <Header />
      <main className="flex flex-col w-full overflow-x-hidden pt-10">
        <div id="home">
          <HeroSection />
        </div>
        <div id="experience">
          <ExperienceSection />
        </div>
        <div id="projects">
          <ProjectSection />
        </div>
        <BannerSection />
        <div id="skills">
          <SkillsSection />
        </div>

        {/* Contact Section */}
        <ContactSection />
      </main>

      <footer className="w-full py-12 mt-20 border-t border-white/5 bg-[#060b11]">
        <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center gap-4">
          <div className="flex gap-2 justify-center items-center">
            <span className="text-cyan-400 text-xl font-bold leading-none mt-1">
              *
            </span>
            <span className="text-white font-semibold tracking-wide uppercase">
              Portfolio
            </span>
          </div>
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Portfolio. All rights reserved.
            Designed for web development excellence.
          </p>
        </div>
      </footer>
    </div>
  );
}
