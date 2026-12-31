
import SectionHeading from "@/components/ui/section-heading";

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <SectionHeading
          eyebrow="01 / About AlphaSync"
          title="Technology should solve real problems."
        />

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
  );
}
