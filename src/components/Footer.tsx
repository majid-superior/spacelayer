import logo from "../assets/logo.png";

interface FooterProps {
  brandName?: string;
  tagline?: string;
}

export function Footer({
  brandName = "SpaceLayer",
  tagline = "Signals 3D objects sitting cleanly on top of a real environment.",
}: FooterProps) {
  return (
    <footer className="border-t border-border-subtle bg-surface/60">
      <div className="max-w-(--container-max) mx-auto px-(--spacing-card) py-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-2">
          <div className="flex items-center gap-2.5">
            <img
              src={logo}
              alt={`${brandName} Logo`}
              className="w-5 h-5 object-contain opacity-80"
            />
            <span className="font-display text-sm font-semibold text-ink-primary">
              {brandName}
            </span>
          </div>
          <p className="text-xs text-ink-secondary leading-relaxed">
            {tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
          <div className="space-y-2">
            <p className="font-semibold text-ink-primary">Product</p>
            <ul className="space-y-1.5 text-ink-secondary">
              <li>
                <a
                  href="#features"
                  className="hover:text-brand-primary transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#technology"
                  className="hover:text-brand-primary transition-colors"
                >
                  Technology
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-ink-primary">Resources</p>
            <ul className="space-y-1.5 text-ink-secondary">
              <li>
                <a
                  href="#docs"
                  className="hover:text-brand-primary transition-colors"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#viewport"
                  className="hover:text-brand-primary transition-colors"
                >
                  Viewport
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-ink-primary">Project</p>
            <ul className="space-y-1.5 text-ink-secondary">
              <li>
                <span>v0.1.0</span>
              </li>
              <li>
                <span>MIT Ready</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border-subtle py-4 px-(--spacing-card) text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} {brandName}. All rights reserved.
      </div>
    </footer>
  );
}
