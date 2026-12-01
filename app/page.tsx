import { existsSync } from "node:fs";
import path from "node:path";
import { CoverageSection } from "@/components/CoverageSection";
import { EngineeringShowcase } from "@/components/EngineeringShowcase";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TopAnnouncementBar } from "@/components/TopAnnouncementBar";

const HAS_PRIMARY_LOGO_PNG = existsSync(
  path.join(process.cwd(), "public", "images", "logo-primary.png")
);

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-white text-navy">
      <TopAnnouncementBar />
      <Navbar hasPrimaryLogoPng={HAS_PRIMARY_LOGO_PNG} />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <EngineeringShowcase />
        <ProcessSection />
        <CoverageSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
