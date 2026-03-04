import Link from "next/link";
import NewsletterForm from "../components/NewsletterForm";
import Section from "../components/Section";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="container-page flex flex-col gap-10 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="max-w-xl">
            <p className="heading text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
              Creator • Writer • Strategist
            </p>
            <h1 className="heading mt-4 text-4xl font-bold uppercase leading-tight tracking-[0.16em] md:text-5xl">
              Helping creative people build work that lasts.
            </h1>
            <p className="mt-5 text-sm text-neutral-700 md:text-base">
              I share clear, practical ideas on designing a career that fits, building an audience you
              respect, and doing work that feels sustainable over the long term.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#newsletter"
                className="inline-flex items-center justify-center bg-accent px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-neutral-900"
              >
                Join the Weekly Newsletter
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center border border-neutral-900 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
              >
                View Projects
              </Link>
            </div>
          </div>
          <div className="max-w-sm text-sm text-neutral-700">
            <p>
              Every week, I send one focused email with a concrete insight or experiment from my own
              work building online projects, teaching, and consulting.
            </p>
          </div>
        </div>
      </section>

      {/* Credibility */}
      <Section eyebrow="Credibility" title="Why listen to Pete?">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
              A decade in the trenches
            </h3>
            <p className="mt-3 text-sm text-neutral-700">
              I have spent years building and teaching online, from solo projects to collaborations
              with established brands.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
              Obsessed with clarity
            </h3>
            <p className="mt-3 text-sm text-neutral-700">
              I strip away jargon and focus on simple, repeatable systems that real people can
              actually use.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
              Built for sustainability
            </h3>
            <p className="mt-3 text-sm text-neutral-700">
              My work centers on long-term creative health, not quick wins that burn you out six
              months from now.
            </p>
          </div>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section eyebrow="Selected Work" title="Featured Projects">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Flagship Podcast",
              description:
                "A long-running interview show where creative professionals share the honest version of how they built their work.",
              href: "/projects"
            },
            {
              title: "Creator Lab Sessions",
              description:
                "Small-group workshops helping people design audience-first projects that feel aligned and sustainable.",
              href: "/projects"
            },
            {
              title: "Weekly Strategy Notes",
              description:
                "A distilled library of written guides, checklists, and templates pulled from my consulting practice.",
              href: "/projects"
            }
          ].map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between border border-neutral-200 px-4 py-5 transition-colors hover:border-neutral-900"
            >
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-neutral-700">{project.description}</p>
              </div>
              <div className="mt-4">
                <Link
                  href={project.href}
                  className="text-sm font-semibold text-neutral-900 underline-offset-4 hover:text-accent hover:underline"
                >
                  View project details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Newsletter Section */}
      <Section
        eyebrow="Newsletter"
        title="One focused email each week."
      >
        <div
          id="newsletter"
          className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-md">
            <p className="text-sm text-neutral-700">
              No noise, no recycled threads. Just one practical, honest note on the behind-the-scenes
              reality of building creative work online, sent every week.
            </p>
          </div>
          <div className="w-full max-w-md">
            <NewsletterForm />
            <p className="mt-2 text-xs text-neutral-500">
              No spam. Unsubscribe with one click at any time.
            </p>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section>
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="heading text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
              Final Call
            </p>
            <h2 className="heading mt-3 text-2xl font-bold uppercase leading-tight tracking-[0.16em] md:text-3xl">
              If you&apos;re serious about your work, join the list.
            </h2>
            <p className="mt-3 text-sm text-neutral-700">
              The newsletter is the best way to stay close to what I&apos;m learning and building in
              real time.
            </p>
          </div>
          <div className="w-full max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </Section>
    </>
  );
}

