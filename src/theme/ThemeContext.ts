import { createContext } from "react";
import type { ThemeMode, ThemePalette } from "./tokens";

export interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  palette: ThemePalette;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
