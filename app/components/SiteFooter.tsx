import { Link, useLocation } from "react-router";
import { ArrowUpRight, FileDown } from "lucide-react";
import { SOCIAL_LINKS } from "~/data/socials";

interface SiteFooterProps {
  onOpenJersey: () => void;
}

export default function SiteFooter({ onOpenJersey }: SiteFooterProps) {
  const { pathname } = useLocation();
  const isContactPage = pathname === "/contact";

  return (
    <footer className="mt-20 pb-12">
      <div className="annual-container">
        <div className="rule-top-heavy pt-10">
          <div
            className={`grid grid-cols-1 gap-10 ${
              isContactPage ? "md:grid-cols-1" : "md:grid-cols-[1.2fr_1fr]"
            }`}
          >
            <div>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <img
                  src="/favicon.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="shrink-0"
                />
                <span className="font-sans text-[14px] font-semibold ink-primary">
                  Chinonye Iyidobi
                </span>
              </div>
              <p className="text-[14px] ink-secondary max-w-[44ch] leading-relaxed mb-5">
                500L Medicine &amp; Surgery at UNEC, Enugu. Building web products, campus tools,
                and Python pipelines.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a href="/cv.pdf" download className="btn-outline btn-icon-left">
                  <FileDown className="h-4 w-4" strokeWidth={1.85} />
                  Download CV
                </a>
                {!isContactPage && (
                  <Link to="/contact" className="btn-ink">
                    Get in touch
                  </Link>
                )}
              </div>
            </div>

            {!isContactPage && (
              <div>
                <h2 className="text-[12px] font-medium ink-tertiary mb-2">Links</h2>
                <ul className="list-none p-0 m-0">
                  {SOCIAL_LINKS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target={s.external ? "_blank" : undefined}
                        rel={s.external ? "noopener noreferrer" : undefined}
                        className="group flex min-h-11 items-center justify-between gap-3 py-2 text-[14px] ink-primary no-underline border-b border-[var(--border-hairline)] hover:text-[var(--accent)] transition-colors duration-150"
                      >
                        <span className="font-medium shrink-0">{s.label}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[12px] ink-tertiary group-hover:text-[var(--accent)] min-w-0 break-all text-right">
                          {s.handle}
                          {s.external && (
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
                          )}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-10 pt-5 rule-top-hairline flex flex-wrap items-center justify-between gap-4 text-[12px] ink-tertiary">
            <span>© 2026 Chinonye Iyidobi, Enugu</span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenJersey}
                className="inline-flex min-h-10 items-center px-2 bg-transparent border-0 text-[12px] ink-tertiary hover:text-[var(--ink-primary)] cursor-pointer transition-colors duration-150"
              >
                Buy me a jersey
              </button>
              <Link
                to="/work"
                className="inline-flex min-h-10 items-center px-2 ink-tertiary no-underline hover:text-[var(--ink-primary)]"
              >
                Work
              </Link>
              <Link
                to="/writing"
                className="inline-flex min-h-10 items-center px-2 ink-tertiary no-underline hover:text-[var(--ink-primary)]"
              >
                Writing
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-10 items-center px-2 ink-tertiary no-underline hover:text-[var(--ink-primary)]"
              >
                Contact
              </Link>
              <Link
                to="/privacy"
                className="inline-flex min-h-10 items-center px-2 ink-tertiary no-underline hover:text-[var(--ink-primary)]"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
