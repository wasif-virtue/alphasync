
import { services } from "@/data/services";
import SectionHeading from "@/components/ui/section-heading";

export default function ServicesSection() {
  return (
    <section className="section section-light" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="02 / What We Do"
          title="Technology solutions built around your needs."
          description="Explore the areas in which AlphaSync works. Final service descriptions and offerings will be confirmed with the company."
        />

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
  );
}
