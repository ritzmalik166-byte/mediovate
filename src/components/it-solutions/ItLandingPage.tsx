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
import { contact, services, faq } from "@/data/itLanding";
import TestimonialsSection from "@/components/it-solutions/TestimonialsSection";
import TrustStatsSection from "@/components/it-solutions/TrustStatsSection";
import WhyMediovateSection from "@/components/it-solutions/WhyMediovateSection";

export default function ItLandingPage() {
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
        <TestimonialsSection />
        <WhyMediovateSection />
        <ProcessSection />
        <TechStackSection />
        <EngagementModelsSection />
        <FaqSection faqs={faq.items.map(({ title, body }) => ({ question: title, answer: body }))} landing />
        <ContactSection
          serviceOptions={[
            ...services.items.map((item) => item.title),
            "I'm not sure yet",
          ]}
        >
          <h2 className="font-jakarta text-[34px] font-bold leading-[1.06] tracking-tight text-white md:text-[44px] xl:text-[54px]">
            Have a Software or Technology <span className="font-instrument text-[1.22em] font-normal italic text-[#d9b88e]">Project in Mind?</span>
          </h2>
          {contact.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="text-lg leading-relaxed text-stone-300"
            >
              {paragraph}
            </p>
          ))}
          <div className="flex flex-wrap gap-4 font-semibold">
            <a title={contact.primary}
              href="#project-enquiry-form"
              className="rounded-full bg-[#e1b785] px-6 py-4 text-stone-900 hover:bg-[#f6d8ac]"
            >
              {contact.primary}
            </a>
            <a title={contact.secondary}
              href="#contact-information"
              className="rounded-full border border-white/50 px-6 py-4 text-white hover:bg-white/10"
            >
              {contact.secondary}
            </a>
          </div>
        </ContactSection>
      </main>
      <SiteFooter />
    </>
  );
}
