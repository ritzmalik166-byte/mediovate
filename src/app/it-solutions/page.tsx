import AiSpotlightSection from "@/components/it-solutions/AiSpotlightSection";
import ContactSection from "@/components/it-solutions/ContactSection";
import EngagementModelsSection from "@/components/it-solutions/EngagementModelsSection";
import FaqSection from "@/components/it-solutions/FaqSection";
import HeroSection from "@/components/it-solutions/HeroSection";
import HeroCarousel from "@/components/it-solutions/HeroCarousel";
import ItsMotion from "@/components/it-solutions/ItsMotion";
import InfluencerBannerSection from "@/components/it-solutions/InfluencerBannerSection";
import IndustriesSection from "@/components/it-solutions/IndustriesSection";
import PortfolioSection from "@/components/it-solutions/PortfolioSection";
import ProcessSection from "@/components/it-solutions/ProcessSection";
import ServicesSection from "@/components/it-solutions/ServicesSection";
import SiteFooter from "@/components/it-solutions/SiteFooter";
import SiteHeader from "@/components/it-solutions/SiteHeader";
import SolutionsSection from "@/components/it-solutions/SolutionsSection";
import TechStackSection from "@/components/it-solutions/TechStackSection";
import TestimonialsSection from "@/components/it-solutions/TestimonialsSection";
import TrustStatsSection from "@/components/it-solutions/TrustStatsSection";
import WhyMediovateSection from "@/components/it-solutions/WhyMediovateSection";

export default function ItSolutionsPage() {
  return (
    <>
      <ItsMotion />
      <SiteHeader />
      <main className="w-full overflow-x-clip">
        <HeroCarousel>
          <HeroSection />
          <InfluencerBannerSection />
        </HeroCarousel>
        <TrustStatsSection />
        <ServicesSection />
        <SolutionsSection />
        <AiSpotlightSection />
        <IndustriesSection />
        <PortfolioSection />
        <WhyMediovateSection />
        <ProcessSection />
        <TechStackSection />
        <EngagementModelsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
