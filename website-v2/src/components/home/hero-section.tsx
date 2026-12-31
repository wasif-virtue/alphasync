import Button from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid-pattern" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="status-dot" />
            TECHNOLOGY · INNOVATION · GLOBAL CONNECTIVITY
          </span>

          <h1>
            Engineering a<span> smarter digital future.</span>
          </h1>

          <p className="hero-description">
            We help organizations move forward through intelligent technology,
            digital solutions, software development and emerging innovations.
          </p>

          <div className="hero-actions">
            <Button href="/services" variant="primary">
              Explore our solutions <span aria-hidden="true">↗</span>
            </Button>

            <Button href="/about" variant="outline">
              Discover AlphaSync
            </Button>
          </div>

          <div className="hero-caption">
            <span>360° TECHNOLOGY APPROACH</span>
            <span>BUILT FOR WHAT&apos;S NEXT</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="globe-core">
            <span>AS</span>
            <small>360°</small>
          </div>

          <span className="orbit-label orbit-label-top">GLOBAL</span>
          <span className="orbit-label orbit-label-bottom">CONNECTED</span>
        </div>
      </div>
    </section>
  );
}
