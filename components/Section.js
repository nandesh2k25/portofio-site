export default function Section({ title, eyebrow, children }) {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="container-page py-12 md:py-16">
        {eyebrow && (
          <p className="heading text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="heading mt-2 text-2xl font-bold uppercase leading-tight tracking-[0.16em] md:text-3xl">
            {title}
          </h2>
        )}
        <div className={title || eyebrow ? "mt-6" : ""}>{children}</div>
      </div>
    </section>
  );
}

