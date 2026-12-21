import { useTheme } from "../theme";

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={!isDark}
      className="inline-flex items-center gap-2 rounded-sm border border-border-subtle bg-surface hover:bg-elevated px-3 py-2 text-xs font-medium text-ink-primary transition-colors cursor-pointer"
    >
      <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
