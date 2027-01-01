
import type { Metadata } from "next";
import Image from "next/image";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

import { company } from "@/data/company";
import { founder } from "@/data/founder";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us | AlphaSync 360 Solutions",
  description:
    "Discover AlphaSync's mission, vision, values and the people behind our technology solutions."
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Company Introduction */}
        <section className="section grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="container">
            <SectionHeading
              eyebrow="ABOUT ALPHASYNC"
              title="Engineering intelligent futures through purposeful technology."
              description={company.tagline}
            />

            <div className="about-copy mt-10 max-w-4xl">
              <p>{company.introduction}</p>
              <p>{company.extendedIntroduction}</p>
            </div>
          </div>
          <div className="relative">
            <Image
  src="/images/about.png"
  alt="AlphaSync technology and innovation"
  width={1200}
  height={800}
  className="w-full h-105 object-cover rounded-2xl"
/>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="section section-light">
          <div className="container grid gap-8 md:grid-cols-2">
            <article className="service-card">
              <span className="service-number">01 / OUR MISSION</span>
              <h3>Why we exist.</h3>
              <p>{company.mission}</p>
            </article>

            <article className="service-card">
              <span className="service-number">02 / OUR VISION</span>
              <h3>Where we are going.</h3>
              <p>{company.vision}</p>
            </article>
          </div>
        </section>

        {/* Values */}
        <section className="section">
          <div className="container">
            <SectionHeading
              eyebrow="WHAT GUIDES US"
              title="The principles behind our work."
              description="Our values shape how we approach technology, collaboration and the solutions we build."
            />

            <div className="service-grid mt-12">
              {company.values.map((value, index) => (
                <article className="service-card" key={value.title}>
                  <span className="service-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className="section section-light">
          <div className="container">
            <SectionHeading
              eyebrow="LEADERSHIP"
              title="Meet our founder."
              description="The vision and leadership behind AlphaSync."
            />

            <article className="mt-12 grid items-center gap-10 md:grid-cols-[280px_1fr]">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
              </div>

              <div>
                <span className="eyebrow">{founder.designation}</span>
                <h3 className="mt-3 text-3xl font-bold text-white">
                  {founder.name}
                </h3>
                <p className="mt-5 leading-relaxed text-slate-300">
                  {founder.shortBio}
                </p>
                <p className="mt-4 leading-relaxed text-slate-300">
                  {founder.biography}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Team */}
       <section className="section">
  <div className="container">
    <SectionHeading
      eyebrow="OUR PEOPLE"
      title="The people behind the solutions."
      description="Meet the professionals combining technical expertise, research, and leadership to drive innovation at AlphaSync."
    />

    <div className="mt-12 grid gap-8">
      {team.map((member) => (
        <article
          key={member.name}
          className="service-card grid gap-6 md:grid-cols-[260px_1fr]"
        >
          {/* Profile Image */}
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl">
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="(max-width: 768px) 100vw, 260px"
              className="object-cover"
            />
          </div>

          {/* Profile Details */}
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold">
              {member.name}
            </h3>

            <span className="eyebrow mt-2 block">
              {member.designation}
            </span>

            {/* Introduction */}
            <div className="mt-5">
              <h4 className="font-semibold">Professional Introduction</h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {member.introduction}
              </p>
            </div>

            {/* Education */}
            <div className="mt-5">
              <h4 className="font-semibold">Education</h4>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
                {member.education.map((item) => (
                  <li className="border-l-2 border-sky-300 pl-3" key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Experience */}
            <div className="mt-5">
              <h4 className="font-semibold">Experience & Achievements</h4>
              <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-300">
                {member.experience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="mt-5">
              <h4 className="font-semibold">Core Expertise</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border px-3 py-1.5 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

        {/* CTA */}
        <section className="section grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="container">
            <div className="contact-content">
              <SectionHeading
                eyebrow="WORK WITH ALPHASYNC"
                title="Let's create something meaningful."
                description="Have an idea, a challenge or a project in mind? Let's start a conversation."
              />
              <Button href="/contact">
                Contact AlphaSync <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>
          <div className="relative">
            <Image src="/images/CTA.png" alt="AlphaSync technology and innovation" className="w-full h-105 object-cover rounded-2xl" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
