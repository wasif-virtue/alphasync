
import type { Metadata } from "next";
import Image from "next/image";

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
        <section className="section grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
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
          <div className="relative">
            <Image src="/images/CTA.png" alt="AlphaSync technology and innovation" className="w-full h-105 object-cover rounded-2xl" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
