import Section from "../../components/Section";

export const metadata = {
  title: "Contact — Pete McPherson"
};

export default function ContactPage() {
  return (
    <>
      <Section title="Contact">
        <div className="max-w-2xl space-y-6 text-sm text-neutral-700">
          <p>
            If you&apos;d like to talk about a project, collaboration, or interview, this form is the
            best place to start. I read every message personally.
          </p>
          <p>
            For direct email, you can also reach me at{" "}
            <a
              href="mailto:hello@example.com"
              className="border-b border-transparent text-neutral-900 underline-offset-4 hover:border-neutral-900 hover:text-accent"
            >
              hello@example.com
            </a>
            .
          </p>
        </div>
      </Section>

      <Section>
        <div className="max-w-lg">
          <form action="#" method="post" className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-2 w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 focus:ring-0"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 focus:ring-0"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                className="mt-2 w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 focus:ring-0"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center bg-accent px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-neutral-900"
            >
              Send Message
            </button>
          </form>
        </div>
      </Section>
    </>
  );
}

