import { useState } from "react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Technology", href: "#technology" },
  { label: "Docs", href: "#docs" },
] as const;

interface NavbarProps {
  onLaunchApp?: () => void;
}

export function Navbar({ onLaunchApp }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex items-center">
      {/* Desktop Navigation */}
      <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-sm font-medium text-ink-secondary hover:text-brand-primary transition-colors"
          >
            {item.label}
          </a>
        ))}

        <button
          type="button"
          onClick={onLaunchApp}
          style={{ boxShadow: "var(--sl-glow-primary)" }}
          className="rounded-sm bg-brand-primary hover:bg-brand-primary-hover text-white dark:text-canvas px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
        >
          Launch App
        </button>
      </nav>

      {/* Mobile Toggle */}
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen((prev) => !prev)}
        className="md:hidden inline-flex items-center justify-center rounded-sm border border-border-subtle bg-surface hover:bg-elevated px-3 py-2 text-xs font-medium text-ink-primary transition-colors cursor-pointer"
      >
        {menuOpen ? "Close" : "Menu"}
      </button>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden absolute left-0 right-0 top-(--spacing-header) border-b border-border-subtle bg-canvas/95 backdrop-blur-md px-(--spacing-card) py-4 flex flex-col gap-3"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-1.5 text-sm font-medium text-ink-secondary hover:text-brand-primary transition-colors"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onLaunchApp?.();
            }}
            className="mt-1 w-full rounded-sm bg-brand-primary hover:bg-brand-primary-hover text-white dark:text-canvas px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
          >
            Launch App
          </button>
        </nav>
      )}
    </div>
  );
}
