import Section from "../../components/Section";
import NewsletterForm from "../../components/NewsletterForm";

export const metadata = {
  title: "About — Pete McPherson"
};

export default function AboutPage() {
  return (
    <>
      <Section title="About Pete">
        <div className="max-w-2xl space-y-6 text-sm text-neutral-700">
          <p>
            I care about helping people build lives and careers that feel honest. Most of my work
            sits at the intersection of teaching, strategy, and long-form content.
          </p>
          <p>
            Over the years I&apos;ve experimented with podcasts, courses, newsletters, live workshops,
            and quiet solo projects. The throughline is always the same: make practical things,
            explain them clearly, and treat the audience with respect.
          </p>
          <p>
            When I&apos;m not working, you&apos;ll usually find me reading, taking long walks, or
            scribbling in a notebook trying to make sense of whatever I&apos;m learning that week.
          </p>
        </div>
      </Section>

      <Section eyebrow="Milestones" title="A short timeline">
        <div className="space-y-6 text-sm text-neutral-700">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
              2014 • First experiments online
            </p>
            <p className="mt-2">
              Started sharing simple articles and audio notes, slowly learning how to show up
              consistently in public.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
              2017 • Turning curiosity into work
            </p>
            <p className="mt-2">
              Launched structured projects, began teaching and collaborating, and learned what it
              means to build trust at scale.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
              2020 • Doubling down on depth
            </p>
            <p className="mt-2">
              Shifted away from quick tactics toward slower, more thoughtful writing, long-form
              interviews, and focused small-group work.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Today • Building sustainable work
            </p>
            <p className="mt-2">
              I help people design projects and careers that feel aligned, spacious, and built to
              last longer than the latest algorithm change.
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Stay Connected" title="Get the weekly note">
        <div className="max-w-md space-y-4 text-sm text-neutral-700">
          <p>
            Each week I send one email with the most useful idea I&apos;ve come across about creative
            work, audience building, or sustainable careers.
          </p>
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}

