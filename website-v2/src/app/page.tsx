import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const services = [
  {
    number: "01",
    title: "AI & Generative AI",
    description:
      "Practical AI solutions designed to help organizations explore new capabilities and improve their digital operations.",
  },
  {
    number: "02",
    title: "AI Automation",
    description:
      "Intelligent workflows and automation concepts that help reduce repetitive work and improve efficiency.",
  },
  {
    number: "03",
    title: "Software Development",
    description:
      "Purpose-built software experiences designed around business requirements, usability and reliability.",
  },
  {
    number: "04",
    title: "Digital Learning",
    description:
      "Digital learning environments and technology that support online education and training.",
  },
  {
    number: "05",
    title: "Web & App Development",
    description:
      "Modern web and application experiences focused on performance, accessibility and usability.",
  },
  {
    number: "06",
    title: "Technology Consulting",
    description:
      "Technology guidance to help organizations evaluate opportunities and make informed digital decisions.",
  },
];

const industries = [
  "Education",
  "Healthcare",
  "Business & Enterprise",
  "Technology",
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="hero" id="home">
  <div className="hero-grid-pattern" aria-hidden="true" />

  <div className="container hero-layout">
    <div className="hero-content">
      <span className="eyebrow">
        <span className="status-dot" />
        TECHNOLOGY · INNOVATION · GLOBAL CONNECTIVITY
      </span>

      <h1>
        Engineering a
        <span> smarter digital future.</span>
      </h1>

      <p className="hero-description">
        We help organizations move forward through intelligent
        technology, digital solutions, software development and
        emerging innovations.
      </p>

      <div className="hero-actions">
        <a href="#services" className="button button-primary">
          Explore our solutions <span aria-hidden="true">↗</span>
        </a>

        <a href="#about" className="button button-outline">
          Discover AlphaSync
        </a>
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

        <section className="section" id="about">
          <div className="container about-grid">
            <div className="section-heading">
              <span className="eyebrow">01 / About AlphaSync</span>
              <h2>Technology should solve real problems.</h2>
            </div>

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

        <section className="section section-light" id="services">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">02 / What We Do</span>
              <h2>Technology solutions built around your needs.</h2>
              <p>
                Explore the areas in which AlphaSync works. Final service
                descriptions and offerings will be confirmed with the company.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="industries">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">03 / Who We Support</span>
              <h2>Technology across different industries.</h2>
              <p>
                Our website will explain the industries and audiences AlphaSync
                serves using company-approved information.
              </p>
            </div>

            <div className="industry-list">
              {industries.map((industry) => (
                <div className="industry-item" key={industry}>
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div>
              <span className="eyebrow">04 / Start a Conversation</span>
              <h2>Have a project or an idea in mind?</h2>
              <p>
                Tell us what you are working on and what you want to achieve.
              </p>
            </div>

            <a href="mailto:contact@alphasync.us" className="button button-primary">
              Contact AlphaSync <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}