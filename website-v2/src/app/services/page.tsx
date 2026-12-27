
import type { Metadata } from "next";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ServicesList from "@/components/services/services-list";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Our Services | AlphaSync 360 Solutions",
  description:
    "Explore AlphaSync's technology service areas, including AI, automation, software development and digital learning.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <ServicesList />

        <section className="section">
          <div className="container">
            <div className="contact-content">
              <SectionHeading
                eyebrow="START A CONVERSATION"
                title="Let's explore what technology can do for you."
                description="Tell us about your organization's needs and the challenges you're looking to solve."
              />

              <Button href="/contact">
                Discuss Your Project{" "}
                <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
