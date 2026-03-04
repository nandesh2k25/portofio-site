import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="heading text-sm font-bold uppercase tracking-[0.18em]">
            Pete McPherson
          </p>
          <p className="mt-2 text-sm text-neutral-600">
            © {new Date().getFullYear()} Pete McPherson. All rights reserved.
          </p>
        </div>
        <div className="max-w-md">
          <h2 className="heading text-sm font-bold uppercase tracking-[0.18em]">
            Weekly Newsletter
          </h2>
          <p className="mt-2 text-sm text-neutral-700">
            Get one concise, practical note each week on building creative, sustainable work.
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </footer>
  );
}

