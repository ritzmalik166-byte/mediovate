import {
  CampaignCtaSection,
  FlagshipServiceSection,
  FooterSection,
  HeroSection,
  HowWeWorkSection,
  IndustriesWeServeSection,
  DigitalMarketingServicesSection,
  InfluencerMarketingServicesSection,
  Navbar,
  OtherServicesSection,
  PlatformReachSection,
  WhoWeAreSection,
  WhyChooseMediovateSection,
} from "@/components/home";
import LenisProvider from "@/components/providers/LenisProvider";
import CallUsModalProvider from "@/components/providers/CallUsModalProvider";
import ConsultationModalProvider from "@/components/providers/ConsultationModalProvider";

export const metadata = {
  title: "Best Influencer Marketing Agency in India | Mediovate",
  description:
    "Looking for the best influencer marketing agency in India? Mediovate delivers ROI-driven influencer campaigns, creator collaborations, UGC content, and brand promotions for startups and enterprises.",
  alternates: {
    canonical: "/influencer-marketing",
  },
};

export default function InfluencerMarketingPage() {
  return (
    <LenisProvider>
      <ConsultationModalProvider>
        <CallUsModalProvider>
          <Navbar />
          <div className="mx-auto w-full overflow-x-hidden">
            <HeroSection />
            <WhoWeAreSection />
            <FlagshipServiceSection />
            <PlatformReachSection />
            <InfluencerMarketingServicesSection />
            <OtherServicesSection />
            <DigitalMarketingServicesSection />
            <WhyChooseMediovateSection />
            <HowWeWorkSection />
            <IndustriesWeServeSection />
            <CampaignCtaSection />
            <FooterSection />
          </div>
        </CallUsModalProvider>
      </ConsultationModalProvider>
    </LenisProvider>
  );
}
