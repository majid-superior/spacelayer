import { Link } from "react-router-dom";

export function TechnologyPage() {
  return (
    <section className="mx-auto w-full max-w-(--container-max) px-(--spacing-card) py-12">
      <h1 className="font-display text-3xl font-bold text-ink-primary">
        Technology
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-ink-secondary">
        Learn about the technology and architecture behind SpaceLayer.
      </p>
      <Link
        to="/signup"
        className="mt-6 inline-flex rounded-sm bg-brand-primary px-4 py-2 text-xs font-semibold text-canvas hover:bg-brand-primary-hover"
      >
        Get Started
      </Link>
    </section>
  );
}
