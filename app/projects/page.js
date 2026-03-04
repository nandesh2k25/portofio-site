import Link from "next/link";
import Section from "../../components/Section";
import NewsletterForm from "../../components/NewsletterForm";

export const metadata = {
  title: "Projects — Pete McPherson"
};

const projects = [
  {
    title: "Long-Form Podcast",
    description:
      "In-depth conversations with independent creatives and builders, focused on the practical realities behind their work.",
    href: "#"
  },
  {
    title: "Creator Playbook",
    description:
      "A structured collection of worksheets and guides that help you clarify your audience, offers, and content strategy.",
    href: "#"
  },
  {
    title: "Office Hours Live Sessions",
    description:
      "Live, small-group calls where we troubleshoot projects together and design simple next steps.",
    href: "#"
  },
  {
    title: "Email Course Experiments",
    description:
      "Short, focused email sequences that walk you through specific creative challenges over a few weeks.",
    href: "#"
  },
  {
    title: "Client Strategy Work",
    description:
      "Quiet, behind-the-scenes consulting for individuals and teams building content-driven businesses.",
    href: "#"
  },
  {
    title: "Resource Library",
    description:
      "Checklists, templates, and swipe files that make it easier to ship thoughtful work without starting from scratch.",
    href: "#"
  }
];

export default function ProjectsPage() {
  return (
    <>
      <Section title="Projects">
        <p className="max-w-2xl text-sm text-neutral-700">
          A selection of ongoing and past projects. These are the places where ideas get tested in
          public and turned into something useful.
        </p>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between border border-neutral-200 px-4 py-5 transition-colors hover:border-neutral-900"
            >
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em]">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm text-neutral-700">{project.description}</p>
              </div>
              <div className="mt-4">
                <Link
                  href={project.href}
                  className="text-sm font-semibold text-neutral-900 underline-offset-4 hover:text-accent hover:underline"
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Newsletter" title="See projects as they happen">
        <div className="max-w-md space-y-4 text-sm text-neutral-700">
          <p>
            The newsletter is where I share the experiments behind these projects before they are
            polished enough for public case studies.
          </p>
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}

