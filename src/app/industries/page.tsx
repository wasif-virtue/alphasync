
import type { Metadata } from "next";
import Image from "next/image";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import IndustryDetails from "@/components/industries/industry-details";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Industries | AlphaSync 360 Solutions",
  description:
    "Explore how AlphaSync applies software development, artificial intelligence, automation and digital platforms across different industries."
};

export default function IndustriesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <IndustryDetails />

        <section className="section grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="container">
            <div className="contact-content">
              <SectionHeading
                eyebrow="YOUR INDUSTRY. YOUR CHALLENGE."
                title="Let's find the right technology solution."
                description="Every organization has different requirements. Tell us about your industry, your goals and the challenges you want to solve."
              />

              <Button href="/contact">
                Discuss Your Requirements{" "}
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
