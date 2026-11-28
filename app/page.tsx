import Hero from "@/components/Hero";
import Work from "@/components/Work";
import SkillsSection from "@/components/SkillsSection";
import Certificates from "@/components/Certificates";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import ScrollProgress from "@/components/ScrollProgress";
import Marquee from "@/components/Marquee";
import TechMarquee from "@/components/TechMarquee";
import CommitTicker from "@/components/CommitTicker";
import FloatingDock from "@/components/FloatingDock";
import FloatingCVButton from "@/components/FloatingCVButton";
import IntroPreloader from "@/components/IntroPreloader";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#09152B] overflow-x-clip selection:bg-[#065F46]/20 selection:text-[#065F46] relative">
      {/* Intro Preloader / Splash Screen Matching Portfolio Theme */}
      <IntroPreloader />

      {/* Pinned Neon Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Floating Modern Action Dock at Bottom */}
      <FloatingDock />

      {/* Fixed Floating Download CV Button */}
      <FloatingCVButton />

      {/* Editorial Split Hero with Three.js 3D Mesh, Parallax & Live Terminal */}
      <Hero />

      {/* High-Impact Kinetic Moving Marquee (Ink Navy & Dark Blue Gradient) */}
      <Marquee
        theme="navy"
        speed={22}
        items={[
          "FULL-STACK ARCHITECTURE",
          "NEXT.JS 16 & REACT 19",
          "AI-DRIVEN APPLICATIONS",
          "ROBUST BACKEND & PRISMA",
          "CROSS-PLATFORM MOBILE APPS",
          "CYBERSECURITY ESSENTIALS",
          "ENTERPRISE ADMISSIONS PLATFORMS",
          "PRODUCTION-GRADE CODE",
        ]}
      />

      {/* Continuously Gliding Technology Ticker */}
      <TechMarquee />

      {/* Selected Works with 3D Tilt Cards, Inspect Modal & Scroll Reveal */}
      <Work />

      {/* Live Developer Commit Streamer */}
      <CommitTicker />

      {/* Categorized Interactive Skills & Experience Suite */}
      <SkillsSection />

      {/* Verified Certificates & Honors Showcase (Google.org, Azure, Cyber '25) */}
      <Certificates />

      {/* Subtle Moving Separator Ticker (Dark Theme) */}
      <Marquee
        theme="dark"
        speed={30}
        direction="right"
        items={[
          "CRAFTED WITH PRECISION",
          "CLEAN ARCHITECTURES",
          "SCALABLE SYSTEMS",
          "CYBERSECURITY DISCIPLINE",
          "AI INNOVATION",
          "MODERN UI/UX",
        ]}
      />

      {/* About Section with 3D Bento Collage, Live Counters & Tabs */}
      <About />

      {/* Capabilities & Dark Mode Services with 3D Bento Cards */}
      <Services />

      {/* Contact & Sub-footer ("Have an idea worth building?") */}
      <Contact />
    </main>
  );
}
