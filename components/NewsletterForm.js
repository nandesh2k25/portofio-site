export default function NewsletterForm({ compact = false }) {
  return (
    <form
      action="#"
      method="post"
      className={`flex w-full flex-col gap-3 ${compact ? "sm:flex-row" : "sm:flex-row"}`}
    >
      <label className="w-full text-sm text-neutral-700" htmlFor="newsletter-email">
        <span className="sr-only">Email address</span>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 focus:ring-0"
        />
      </label>
      <button
        type="submit"
        className="w-full whitespace-nowrap bg-accent px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-neutral-900 sm:w-auto"
      >
        Subscribe
      </button>
    </form>
  );
}

