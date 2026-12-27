
import type { Metadata } from "next";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import IndustriesList from "@/components/industries/industries-list";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Industries | AlphaSync 360 Solutions",
  description:
    "Explore the industries AlphaSync 360 Solutions aims to support through technology and digital solutions.",
};

export default function IndustriesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <IndustriesList />

        <section className="section">
          <div className="container">
            <div className="contact-content">
              <SectionHeading
                eyebrow="WORK WITH US"
                title="Let's find the right technology approach."
                description="Tell us about your organization and the challenges you want to address."
              />

              <Button href="/contact">
                Get in Touch <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
