
import { Header } from "./Components/Header";
import { HeroSection } from "./Components/HeroSection";
import { PortfolioSection } from "./Components/PortfolioSection";
import { AppPortfolioSection } from "./Components/AppPortfolioSection";
import { ExperienceSection } from "./Components/ExperienceSection";
import { ServicesSection } from "./Components/ServicesSection";
import { AboutSection } from "./Components/AboutSection";
import { ContactSection } from "./Components/ContactSection";
import { Footer } from "./Components/Footer";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#07152E] text-white flex flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#2563EB] focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1 w-full">
        <HeroSection />
        <PortfolioSection />
        <AppPortfolioSection />
        <ExperienceSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
