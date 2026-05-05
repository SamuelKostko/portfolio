import { CustomCursor } from "@/components/effects/CustomCursor";
import { DynamicGrid } from "@/components/effects/DynamicGrid";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StackSection } from "@/components/sections/StackSection";
import { CatalogsSection } from "@/components/sections/CatalogsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      {/* Global effects */}
      <CustomCursor />
      <DynamicGrid />

      {/* Radial vignette — subtle depth */}
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,255,136,0.05) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <CatalogsSection />
        <StackSection />
        <ContactSection />
      </main>
    </>
  );
}
