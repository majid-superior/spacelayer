import logo from "./assets/logo.png";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { useTheme } from "./theme";

const SECTIONS = [
  {
    id: "features",
    title: "Spatial Anchoring",
    description:
      "Ground 3D signals onto real-world planes with consistent contact shadows and depth cues.",
  },
  {
    id: "technology",
    title: "Token-Synced Rendering",
    description:
      "Keep UI chrome, lighting accents, and HUD overlays aligned with a single theme source.",
  },
  {
    id: "docs",
    title: "Modular Architecture",
    description:
      "Isolate viewport canvases, placement solvers, and telemetry panels inside src/features/.",
  },
] as const;

export function App() {
  const { palette, theme } = useTheme();

  const handleLaunchApp = () => {
    document.getElementById("viewport")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-canvas text-ink-primary font-sans flex flex-col transition-colors duration-200"
    >
      <Header onLaunchApp={handleLaunchApp} />

      <main className="flex-1">
        {/* Hero / Viewport Entry */}
        <section
          id="viewport"
          className="max-w-(--container-max) mx-auto px-(--spacing-card) py-(--spacing-section) flex flex-col items-center text-center"
        >
          <div className="relative group mb-8">
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"
            />
            <div className="relative rounded-2xl border border-border-subtle bg-surface p-6 flex items-center justify-center">
              <img
                src={logo}
                alt="SpaceLayer Monogram"
                className="w-24 h-24 sm:w-32 sm:h-32 object-contain animate-float"
              />
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight">
            SpaceLayer
          </h1>
          <p className="mt-4 text-lg text-ink-secondary max-w-2xl leading-relaxed">
            Signals 3D objects sitting cleanly on top of a real environment.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleLaunchApp}
              style={{ boxShadow: "var(--sl-glow-primary)" }}
              className="rounded-md bg-brand-primary hover:bg-brand-primary-hover text-white dark:text-canvas px-6 py-3 text-sm font-semibold transition-colors cursor-pointer"
            >
              Get Started
            </button>
            <a
              href="#docs"
              className="rounded-md border border-border-subtle bg-surface hover:bg-elevated px-6 py-3 text-sm font-semibold text-ink-primary transition-colors"
            >
              Read Documentation
            </a>
          </div>

          <span className="sr-only">Active accent: {palette.primary}</span>
        </section>

        {/* Feature / Technology / Docs Sections */}
        <section className="max-w-(--container-max) mx-auto px-(--spacing-card) pb-(--spacing-section)">
          <div className="grid gap-6 md:grid-cols-3">
            {SECTIONS.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-lg border border-border-subtle bg-surface p-(--spacing-card) text-left"
              >
                <h2 className="font-display text-lg font-bold text-ink-primary">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  {section.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
