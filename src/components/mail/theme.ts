export type Theme = "light" | "dark" | "system";

export const THEME_STORAGE_KEY = "resend-mail-client.theme.v1";
export const DEFAULT_THEME: Theme = "system";

export function loadTheme(): Theme {
  if (typeof window === "undefined") return DEFAULT_THEME;
  const value = window.localStorage.getItem(THEME_STORAGE_KEY);
  return value === "light" || value === "dark" || value === "system" ? value : DEFAULT_THEME;
}

export function saveTheme(theme: Theme) {
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function prefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyTheme(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && prefersDark());
  document.documentElement.classList.toggle("dark", dark);
}
