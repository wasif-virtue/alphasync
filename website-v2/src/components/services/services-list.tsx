
import { services } from "@/data/services";
import SectionHeading from "@/components/ui/section-heading";

export default function ServicesList() {
  return (
    <section className="section section-light">
      <div className="container">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Technology solutions built around your needs."
          description="Explore the technology areas AlphaSync works in. Specific service offerings will be confirmed with the company."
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
