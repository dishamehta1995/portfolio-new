export const THEME_STORAGE_KEY = "portfolio-theme";

export const THEME_INITIALIZATION_SCRIPT = `(() => {
  try {
    const preference = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    if (preference === "light" || preference === "dark") {
      document.documentElement.dataset.theme = preference;
      return;
    }
    document.documentElement.removeAttribute("data-theme");
  } catch (error) {
    console.error("Could not read the saved theme preference.", error);
    document.documentElement.removeAttribute("data-theme");
  }
})();`;

export function toggleThemePreference() {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const nextTheme = isDark ? "light" : "dark";

  root.dataset.theme = nextTheme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (error) {
    console.error("Could not persist the theme preference.", error);
  }
}
