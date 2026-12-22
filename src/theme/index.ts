export {
  themePalettes,
  themeTokens,
  type ThemeMode,
  type ThemePalette,
  type ThemeTokens,
} from "./tokens";
export { ThemeProvider } from "./ThemeProvider";
export { useTheme } from "./useTheme";

export function cssVar(name: string): string {
  return `var(--${name})`;
}
