import { useState } from "react";
import { useAuth } from "../features/auth/context/useAuth";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Features", to: "/features" },
  { label: "Technology", to: "/technology" },
  { label: "Docs", to: "/docs" },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { isAuthenticated, isSubmitting, signOff } = useAuth();

  const handleSignOff = () => {
    void signOff();
    setMenuOpen(false);
  };

  return (
    <div className="flex items-center">
      {/* Desktop Navigation */}

      <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="text-sm font-medium text-ink-secondary hover:text-brand-primary transition-colors"
          >
            {item.label}
          </Link>
        ))}
        {isAuthenticated ? (
          <button
            type="button"
            onClick={handleSignOff}
            disabled={isSubmitting}
            className="text-sm font-medium text-status-danger hover:opacity-80 transition-opacity"
          >
            {isSubmitting ? "Signing off..." : "Sign Off"}
          </button>
        ) : (
          <>
            <Link
              to="/signin"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 rounded-sm border border-border-subtle bg-surface hover:bg-elevated px-3 py-2 text-xs font-medium text-ink-primary transition-colors cursor-pointer"
            >
              <span aria-hidden="true">→</span>
              <span>Sign In</span>
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center rounded-sm bg-brand-primary px-3 py-2 text-xs font-semibold text-canvas hover:bg-brand-primary-hover transition-colors"
            >
              Get Started
            </Link>
          </>
        )}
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
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="py-1.5 text-sm font-medium text-ink-secondary hover:text-brand-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleSignOff}
              disabled={isSubmitting}
              className="py-1.5 text-left text-sm font-medium text-status-danger"
            >
              {isSubmitting ? "Signing off..." : "Sign Off"}
            </button>
          ) : (
            <>
              <Link
                to="/signin"
                onClick={() => setMenuOpen(false)}
                className="py-1.5 text-left text-sm font-medium text-brand-primary"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-flex w-fit rounded-sm bg-brand-primary px-3 py-2 text-xs font-semibold text-canvas"
              >
                Get Started
              </Link>
            </>
          )}
        </nav>
      )}
    </div>
  );
}
