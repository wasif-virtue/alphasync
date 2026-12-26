import Button from "@/components/ui/button";

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-inner">
        <div>
          <span className="eyebrow">04 / Start a Conversation</span>

          <h2>Have a project or an idea in mind?</h2>

          <p>Tell us what you are working on and what you want to achieve.</p>
        </div>

        <Button href="mailto:contact@alphasync.us" variant="primary">
          Contact AlphaSync <span aria-hidden="true">↗</span>
        </Button>
      </div>
    </section>
  );
}
