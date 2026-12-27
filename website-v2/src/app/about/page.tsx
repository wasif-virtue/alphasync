
import type { Metadata } from "next";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | AlphaSync 360 Solutions",
  description:
    "Learn about AlphaSync 360 Solutions and our focus on practical technology, digital solutions and meaningful outcomes.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* About Introduction */}
        <section className="section" id="about">
          <div className="container about-grid">
            <SectionHeading
              eyebrow="ABOUT ALPHASYNC"
              title="Technology should solve real problems."
            />

            <div className="about-copy">
              <p>
                Technology is most valuable when it creates meaningful
                outcomes. AlphaSync focuses on digital solutions that help
                organizations improve how they work, learn and serve people.
              </p>

              <p>
                From software and web experiences to digital learning and
                emerging technologies, our goal is to turn technology
                opportunities into practical solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="section">
          <div className="container">
            <SectionHeading
              eyebrow="OUR APPROACH"
              title="Practical solutions. Meaningful outcomes."
              description="We focus on understanding real organizational needs and applying technology in ways that support better work, learning and services."
            />
          </div>
        </section>

        {/* Call to Action */}
        <section className="section">
          <div className="container">
            <div className="contact-content">
              <SectionHeading
                eyebrow="LET'S CONNECT"
                title="Have a challenge worth solving?"
                description="Let's discuss how technology could support your organization's next step."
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
