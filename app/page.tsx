import type { Metadata } from "next";
import Hero from "./components/Hero";
import SocialProof from "./components/SocialProof";
import Services from "./components/Services";
import RfqDemo from "./components/RfqDemo";
import AiAutomation from "./components/AiAutomation";
import WhyZinfell from "./components/WhyZinfell";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import { homeContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: homeContent.metadata.title,
  description: homeContent.metadata.description,
};

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Services />
      <RfqDemo />
      <AiAutomation />
      <WhyZinfell />
      <FinalCta
        eyebrow={homeContent.ctaBanner.eyebrow}
        title={homeContent.ctaBanner.headline}
        description={homeContent.ctaBanner.subheadline}
        buttonText={homeContent.ctaBanner.primaryCta.label}
        buttonHref={homeContent.ctaBanner.primaryCta.href}
      />
      <Faq />
    </>
  );
}
