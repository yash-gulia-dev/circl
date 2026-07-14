import Navbar from "../landing/Navbar";

/**
 * Lightweight shell for the marketing pages linked from the landing
 * nav (Features, For Groups, About Us). Keeps the same dark theme and
 * header as the hero without duplicating it — these pages are light
 * placeholders; flesh them out with real content/design when ready.
 */
export default function MarketingPageShell({ eyebrow, title, description, children }) {
  return (
    <div className="min-h-screen bg-base-950">
      <Navbar />
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-36 lg:px-12">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-circl-orange">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-xl text-lg text-ink-300">{description}</p>
        )}
        {children}
      </div>
    </div>
  );
}
