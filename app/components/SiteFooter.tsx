import { Link } from "react-router";
import { ArrowUpRight, FileDown, Shirt } from "lucide-react";
import { SOCIAL_LINKS } from "~/data/socials";

interface SiteFooterProps {
  onOpenJersey: () => void;
}

export default function SiteFooter({ onOpenJersey }: SiteFooterProps) {
  return (
    <footer className="mt-20 pb-12">
      <div className="annual-container">
        <div className="rule-top-heavy pt-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <img
                  src="/favicon.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="shrink-0"
                />
                <span className="font-sans text-[14.5px] font-semibold ink-primary">
                  Chinonye Iyidobi
                </span>
              </div>
              <p className="text-[14.5px] ink-secondary max-w-[44ch] leading-relaxed mb-5">
                500L Medicine &amp; Surgery student at UNEC, Enugu. Building web products,
                campus tools, and Python pipelines.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="/cv.pdf" download className="btn-outline text-[13.5px]">
                  <FileDown className="h-4 w-4" strokeWidth={1.8} />
                  Download CV
                </a>
                <button type="button" onClick={onOpenJersey} className="barca-gold-btn text-[13.5px]">
                  <Shirt className="h-4 w-4" strokeWidth={2} />
                  Buy me a jersey
                </button>
              </div>
            </div>

            <div>
              <h2 className="text-[13px] font-medium ink-tertiary mb-3">Links</h2>
              <ul className="space-y-1.5 list-none p-0 m-0">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target={s.external ? "_blank" : undefined}
                      rel={s.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-3 py-1.5 text-[14px] ink-primary no-underline border-b border-[var(--border-hairline)] hover:text-[var(--accent)] transition-colors duration-150"
                    >
                      <span className="font-medium shrink-0">{s.label}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-[12px] ink-tertiary group-hover:text-[var(--accent)] min-w-0 break-all text-right">
                        {s.handle}
                        {s.external && <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-5 rule-top-hairline flex flex-wrap items-center justify-between gap-4 text-[13px] ink-tertiary">
            <span>© 2026 Chinonye Iyidobi, Enugu</span>
            <div className="flex items-center gap-5">
              <Link to="/work" className="ink-tertiary no-underline hover:text-[var(--ink-primary)]">
                Work
              </Link>
              <Link to="/writing" className="ink-tertiary no-underline hover:text-[var(--ink-primary)]">
                Writing
              </Link>
              <Link to="/contact" className="ink-tertiary no-underline hover:text-[var(--ink-primary)]">
                Contact
              </Link>
              <Link to="/privacy" className="ink-tertiary no-underline hover:text-[var(--ink-primary)]">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
