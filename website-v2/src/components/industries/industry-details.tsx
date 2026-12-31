
import { industries } from "@/data/industries";
import SectionHeading from "@/components/ui/section-heading";

export default function IndustryDetails() {
  return (
    <section className="section section-light">
      <div className="container">
        <SectionHeading
          eyebrow="INDUSTRIES WE SUPPORT"
          title="Technology shaped around industry needs."
          description="Different industries face different challenges. We explore practical digital solutions that help organizations improve their services, operations and experiences."
        />

        <div className="service-grid mt-12">
          {industries.map((industry) => (
            <article
              className="service-card"
              id={industry.slug}
              key={industry.slug}
            >
              <span className="service-number">
                {industry.number} / INDUSTRY
              </span>

              <h3>{industry.name}</h3>

              <p>{industry.description}</p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                  Relevant Solutions
                </h4>

                <ul className="space-y-3">
                  {industry.solutions.map((solution) => (
                    <li
                      key={solution}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                    >
                      <span
                        className="mt-1 text-cyan-400"
                        aria-hidden="true"
                      >
                        →
                      </span>
                      <span>{solution}</span>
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
