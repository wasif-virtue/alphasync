
import { services } from "@/data/services";
import SectionHeading from "@/components/ui/section-heading";

export default function ServicesDetails() {
  return (
    <section className="section section-light">
      <div className="container">
        <SectionHeading
          eyebrow="OUR EXPERTISE"
          title="Technology solutions for every stage of your digital journey."
          description="Explore our service areas and the capabilities within each one. Our approach focuses on practical solutions, thoughtful engineering and meaningful outcomes."
        />

        <div className="service-grid">
          {services.map((service) => (
            <article
              className="service-card"
              key={service.slug}
              id={service.slug}
            >
              <span className="service-number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                  Our Capabilities
                </h4>

                <ul className="space-y-4">
                  {service.subServices.map((subService) => (
                    <li key={subService.title}>
                      <h5 className="font-semibold text-white">
                        {subService.title}
                      </h5>

                      <p className="mt-1 text-sm leading-relaxed">
                        {subService.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
