import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { DemoGallery } from "@/components/landing/demo-gallery";
import { WhyGod } from "@/components/landing/why-god";
import { Pricing } from "@/components/landing/pricing";
import { Faq } from "@/components/landing/faq";
import { PartnerCta } from "@/components/landing/partner-cta";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <DemoGallery />
        <WhyGod />
        <Pricing />
        <Faq />
        <PartnerCta />
      </main>
      <Footer />
    </>
  );
}
