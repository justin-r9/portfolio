export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "iyidobi_theme";
const LIGHT_COLOR = "#F6F5F1";
const DARK_COLOR = "#111110";

export function readThemeFromDom(): ResolvedTheme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function applyTheme(theme: ResolvedTheme): ResolvedTheme {
  if (typeof document === "undefined") return theme;

  const root = document.documentElement;
  root.classList.add("no-transitions");
  root.setAttribute("data-theme", theme);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? DARK_COLOR : LIGHT_COLOR);
  }

  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore private browsing storage restrictions
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove("no-transitions");
    });
  });

  return theme;
}

export function toggleTheme(): ResolvedTheme {
  const next: ResolvedTheme = readThemeFromDom() === "dark" ? "light" : "dark";
  return applyTheme(next);
}

export const THEME_INIT_SCRIPT = `(function(){try{var k="iyidobi_theme",s=localStorage.getItem(k),t=(s==="light"||s==="dark")?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute("content",t==="dark"?"#111110":"#F6F5F1");}}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;
