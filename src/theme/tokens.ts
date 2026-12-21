export type ThemeMode = "dark" | "light";

const sharedTokens = {
  brand: {
    name: "SpaceLayer",
    tagline: "Signals 3D objects sitting cleanly on top of a real environment.",
  },
  fonts: {
    sans: '"Inter", ui-sans-serif, system-ui, -apple-system, sans-serif',
    display: '"Space Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
  },
  fontSize: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "4xl": "2.25rem",
    "6xl": "3.75rem",
  },
  spacing: {
    unit: "0.25rem",
    containerMax: "80rem",
    headerHeight: "4rem",
    sectionY: "5rem",
    cardPad: "1.5rem",
    gutter: "1.5rem",
  },
  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    full: "9999px",
  },
  elevation: {
    glowPrimary: "0 10px 25px -5px rgba(6, 182, 212, 0.2)",
    floatY: "-8px",
  },
  zIndex: {
    base: 0,
    sticky: 30,
    overlay: 40,
    hud: 50,
  },
} as const;

export const themePalettes = {
  dark: {
    primary: "#06b6d4",
    primaryHover: "#22d3ee",
    secondary: "#2563eb",
    accent: "#818cf8",
    bgCanvas: "#020617",
    bgSurface: "#0f172a",
    bgElevated: "#1e293b",
    borderSubtle: "#1e293b",
    textPrimary: "#f1f5f9",
    textSecondary: "#94a3b8",
    textMuted: "#64748b",
    success: "#10b981",
    warning: "#f59e0b",
    danger: "#ef4444",
  },
  light: {
    primary: "#0891b2", // slightly deeper cyan for contrast on light surfaces
    primaryHover: "#0e7490",
    secondary: "#1d4ed8",
    accent: "#4f46e5",
    bgCanvas: "#f8fafc", // slate-50
    bgSurface: "#ffffff",
    bgElevated: "#f1f5f9", // slate-100
    borderSubtle: "#e2e8f0", // slate-200
    textPrimary: "#0f172a", // slate-900
    textSecondary: "#475569", // slate-600
    textMuted: "#64748b", // slate-500
    success: "#059669",
    warning: "#d97706",
    danger: "#dc2626",
  },
} as const;

export const themeTokens = {
  ...sharedTokens,
  colors: themePalettes.dark,
} as const;

export type ThemeTokens = typeof themeTokens;
export type ThemePalette = (typeof themePalettes)[ThemeMode];
