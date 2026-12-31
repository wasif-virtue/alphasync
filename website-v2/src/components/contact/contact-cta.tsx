
import Button from "@/components/ui/button";

export default function ContactCTA() {
  return (
    <section className="contact-section">
      <div className="container contact-inner">
        <div>
          <span className="eyebrow">START A CONVERSATION</span>

          <h2>Have a project or an idea in mind?</h2>

          <p>
            Tell us what you are working on and what you want to achieve.
          </p>
        </div>

        <Button href="/contact" variant="primary">
          Contact AlphaSync <span aria-hidden="true">↗</span>
        </Button>
      </div>
    </section>
  );
}
