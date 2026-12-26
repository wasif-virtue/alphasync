
import { industries } from "@/data/industries";
import SectionHeading from "@/components/ui/section-heading";

export default function IndustriesSection() {
  return (
    <section className="section" id="industries">
      <div className="container">
        <SectionHeading
          eyebrow="03 / Who We Support"
          title="Technology across different industries."
          description="Our website will explain the industries and audiences AlphaSync serves using company-approved information."
        />

        <div className="industry-list">
          {industries.map((industry) => (
            <div className="industry-item" key={industry.name}>
              {industry.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
