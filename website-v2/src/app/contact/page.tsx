
import type { Metadata } from "next";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SectionHeading from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Contact Us | AlphaSync 360 Solutions",
  description:
    "Get in touch with AlphaSync 360 Solutions to discuss your organization's technology needs and project ideas.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="section">
          <div className="container">
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title="Let's start a conversation."
              description="Have a question, a project idea or a technology challenge? We'd like to hear about it."
            />

            <div className="contact-content">
              <h3>Tell us about your project.</h3>

              <p>
                Contact AlphaSync to discuss your requirements, explore
                potential solutions and take the next step.
              </p>

              <a
                className="button mt-3 button-primary"
                href="mailto:writers@alphasync.us"
              >
                Email AlphaSync <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
