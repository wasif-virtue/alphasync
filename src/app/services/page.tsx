
import type { Metadata } from "next";
import Image from "next/image";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ServicesDetails from "@/components/services/services-details";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Our Services | AlphaSync 360 Solutions",
  description:
    "Explore AlphaSync technology services, including artificial intelligence, automation, software development, digital learning and web applications.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <ServicesDetails />

        <section className="section grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="container">
            <div className="contact-content">
              <SectionHeading
                eyebrow="LET'S BUILD SOMETHING"
                title="Have a technology challenge?"
                description="Tell us about your requirements and let's explore how the right technology can help move your organization forward."
              />

              <Button href="/contact">
                Discuss Your Project{" "}
                <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>
          <div className="relative">
            <Image src="/images/CTA.png" alt="AlphaSync technology and innovation" className="w-full h-105 object-cover rounded-2xl" />
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
