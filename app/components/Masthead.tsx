import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Moon, Sun, Menu, X } from "lucide-react";
import { readThemeFromDom, toggleTheme, type ResolvedTheme } from "~/lib/theme";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "Off-Duty", href: "/#off-duty" },
];

export default function Masthead() {
  const location = useLocation();
  const [theme, setTheme] = useState<ResolvedTheme>("light");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setTheme(readThemeFromDom());
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  function handleThemeToggle() {
    const next = toggleTheme();
    setTheme(next);
  }

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        backgroundColor: "var(--bg-bar)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      <div className="annual-container">
        <div className="flex h-16 items-center justify-between gap-4 rule-heavy">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex min-h-11 items-center gap-2.5 ink-primary no-underline shrink-0 pressable"
          >
            <img
              src="/favicon.svg"
              alt=""
              width={26}
              height={26}
              className="shrink-0"
            />
            <span className="font-sans text-[14px] font-semibold tracking-[0.01em]">
              Chinonye Iyidobi
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-2" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isHash = item.href.includes("#");
              const active =
                !isHash &&
                (location.pathname === item.href ||
                  location.pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`inline-flex min-h-10 min-w-10 items-center justify-center px-3 text-[14px] no-underline rounded-[4px] transition-colors duration-150 ${
                    active
                      ? "ink-accent font-semibold"
                      : "ink-secondary hover:text-[var(--ink-primary)] hover:bg-[var(--bg-sunken)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className={`inline-flex min-h-10 min-w-10 items-center justify-center px-3 text-[14px] font-semibold no-underline rounded-[4px] transition-colors duration-150 ${
                location.pathname === "/contact"
                  ? "ink-primary underline"
                  : "ink-accent hover:bg-[var(--bg-sunken)]"
              }`}
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="pressable ml-1 inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] ink-secondary hover:bg-[var(--bg-sunken)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <span className="theme-icon-wrap" aria-hidden="true">
                <Sun className="h-4 w-4 theme-icon-sun" strokeWidth={1.85} />
                <Moon className="h-4 w-4 theme-icon-moon" strokeWidth={1.85} />
              </span>
            </button>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="pressable inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] ink-primary"
            >
              <span className="theme-icon-wrap" aria-hidden="true">
                <Sun className="h-4 w-4 theme-icon-sun" strokeWidth={1.85} />
                <Moon className="h-4 w-4 theme-icon-moon" strokeWidth={1.85} />
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="pressable inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] ink-primary"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.85} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.85} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden py-3 rule-hairline flex flex-col gap-1"
            style={{ backgroundColor: "var(--bg-canvas)" }}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between min-h-11 px-3 text-[16px] font-medium ink-primary no-underline rounded-[4px] hover:bg-[var(--bg-sunken)]"
              >
                <span>{item.label}</span>
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between min-h-11 px-3 text-[16px] font-semibold ink-accent no-underline rounded-[4px] hover:bg-[var(--bg-sunken)]"
            >
              <span>Contact</span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
