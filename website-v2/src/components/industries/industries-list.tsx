
import { industries } from "@/data/industries";
import SectionHeading from "@/components/ui/section-heading";

export default function IndustriesList() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="WHO WE SUPPORT"
          title="Technology across different industries."
          description="Explore the industries and audiences AlphaSync aims to support through practical technology and digital solutions."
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
