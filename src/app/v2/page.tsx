import {
  AiSpotlightSection,
  ContactCtaSection,
  EngagementModelsSection,
  FaqSection,
  FooterSection,
  HeroSection,
  IndustriesSection,
  PortfolioSection,
  ProcessSection,
  ServicesOverviewSection,
  SolutionsSection,
  TechStackSection,
  TestimonialsSection,
  TrustStatsSection,
  WhyMediovateSection,
} from "@/components/v2";
import LenisProvider from "@/components/providers/LenisProvider";

export default function V2HomePage() {
  return (
    <LenisProvider>
      <main className="mx-auto w-full overflow-x-clip">
        <HeroSection />
        <TrustStatsSection />
        <ServicesOverviewSection />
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
        <ContactCtaSection />
        <FooterSection />
      </main>
    </LenisProvider>
  );
}
