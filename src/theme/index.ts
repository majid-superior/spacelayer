export {
  themePalettes,
  themeTokens,
  type ThemeMode,
  type ThemePalette,
  type ThemeTokens,
} from "./tokens";
export { ThemeProvider, useTheme } from "./ThemeProvider";

export function cssVar(name: string): string {
  return `var(--${name})`;
}
