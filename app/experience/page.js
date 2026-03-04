import Section from "../../components/Section";
import NewsletterForm from "../../components/NewsletterForm";

export const metadata = {
  title: "Experience — Pete McPherson"
};

const experiences = [
  {
    role: "Creative Strategist & Educator",
    company: "Independent",
    period: "2019 — Present",
    description:
      "Designing content, workshops, and coaching offers that help creatives build calm, audience-first businesses."
  },
  {
    role: "Host & Producer",
    company: "Long-Form Podcast",
    period: "2016 — Present",
    description:
      "Interviewing hundreds of practitioners about the honest version of their careers, with a focus on practical takeaways."
  },
  {
    role: "Consultant",
    company: "Selected Clients",
    period: "2018 — Present",
    description:
      "Partnering with individuals and small teams to clarify positioning, design offers, and create content systems."
  },
  {
    role: "Workshop Facilitator",
    company: "Creator Labs",
    period: "2020 — 2024",
    description:
      "Leading live, small-group sessions on audience building, writing, and project design for online creators."
  },
  {
    role: "Early Experiments",
    company: "Various Online Projects",
    period: "2014 — 2018",
    description:
      "Running small, scrappy experiments in blogging, video, and online communities to learn how people actually respond."
  }
];

export default function ExperiencePage() {
  return (
    <>
      <Section title="Experience">
        <p className="max-w-2xl text-sm text-neutral-700">
          A brief look at the work that has most shaped how I think about creative careers, audience
          building, and sustainable growth.
        </p>
      </Section>

      <Section>
        <div className="space-y-8">
          {experiences.map((item) => (
            <article key={item.role + item.period} className="flex flex-col gap-2">
              <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.14em]">
                    {item.role}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
                    {item.company}
                  </p>
                </div>
                <p className="text-xs text-neutral-600">{item.period}</p>
              </div>
              <p className="max-w-2xl text-sm text-neutral-700">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Newsletter" title="Ongoing work, in your inbox">
        <div className="max-w-md space-y-4 text-sm text-neutral-700">
          <p>
            The best way to follow what I&apos;m learning next is through the weekly newsletter. It&apos;s
            where I share the experiments behind the bullet points.
          </p>
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}

