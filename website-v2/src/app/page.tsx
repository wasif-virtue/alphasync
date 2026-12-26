
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about-section";
import ServicesSection from "@/components/home/services-section";
import IndustriesSection from "@/components/home/industries-section";
import ContactSection from "@/components/home/contact-section";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <IndustriesSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </>
  );
}
