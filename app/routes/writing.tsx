import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { AMOLED_POSTMORTEM } from "~/data/amoled-article";
import { QUORA_HIGHLIGHTS } from "~/data/socials";
import { buildMeta } from "~/lib/meta";

export function meta() {
  return buildMeta({
    title: "Writing — Chinonye Iyidobi",
    description:
      "Hardware debugging notes and 1.6M+ views of public writing on Quora.",
    path: "/writing",
    ogImage: "/og/amoled-dsc-forensics.png",
  });
}

export default function WritingPage() {
  return (
    <main className="annual-container py-12 md:py-16">
      <header className="max-w-3xl mb-12">
        <h1 className="font-serif text-[clamp(2.75rem,5.2vw,4.25rem)] leading-[1.0] tracking-[-0.02em] ink-primary mb-4">
          Writing
        </h1>
        <p className="text-[16px] leading-[1.6] ink-secondary max-w-[60ch]">
          Debugging write-ups hosted here, plus my older Quora archive.
        </p>
      </header>

      {/* Featured Essay */}
      <section className="rule-top-heavy rule-hairline py-10 mb-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
        <div>
          <div className="text-[12px] tnum mb-3 flex flex-wrap gap-3">
            <span className="ink-tertiary">{AMOLED_POSTMORTEM.published}</span>
            <span className="ink-tertiary">{AMOLED_POSTMORTEM.readTime}</span>
          </div>
          <Link to="/writing/amoled-dsc-forensics" className="no-underline group">
            <h2
              className="font-serif text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.04] ink-primary group-hover:text-[var(--accent)] transition-colors duration-150"
              style={{ viewTransitionName: "essay-title-amoled" }}
            >
              {AMOLED_POSTMORTEM.title}
            </h2>
          </Link>
          <p className="text-[16px] leading-[1.62] ink-secondary max-w-[60ch] mt-4">
            {AMOLED_POSTMORTEM.subtitle}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-4 mb-6">
            {AMOLED_POSTMORTEM.tags.map((tag) => (
              <span
                key={tag}
                className="text-[12px] surface-sunken ink-secondary px-2 py-0.5 rounded-[4px]"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link to="/writing/amoled-dsc-forensics" className="btn-accent">
            Read postmortem
          </Link>
        </div>

        {/* Clean 2x2 grid: bottom two cells both omit bottom border */}
        <dl className="surface-plate rounded-[8px] p-5 m-0 grid grid-cols-2 gap-x-5 gap-y-4 tnum">
          {AMOLED_POSTMORTEM.summaryMetrics.map((m, idx) => (
            <div
              key={m.label}
              className={
                idx < 2 ? "border-b border-[var(--border-hairline)] pb-4" : ""
              }
            >
              <dt className="text-[12px] ink-tertiary mb-1">{m.label}</dt>
              <dd className="m-0 font-mono text-[24px] font-semibold ink-primary leading-tight">
                {m.value}
              </dd>
              <div className="text-[12px] ink-secondary mt-1">{m.note}</div>
            </div>
          ))}
        </dl>
      </section>

      {/* Quora Archive — no "Over 1.6M+" double qualifier, no repeated stat */}
      <section className="surface-plate rounded-[8px] p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <div className="text-[12px] ink-tertiary mb-2">
            Quora (@{QUORA_HIGHLIGHTS.username})
          </div>
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] ink-primary mb-2">
            {QUORA_HIGHLIGHTS.totalViews} views across technology, medicine, and general Q&amp;A
          </h2>
          <p className="text-[14px] ink-secondary max-w-[54ch]">
            A few years of answering technical and general-interest questions plainly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-4 shrink-0">
          <div className="tnum md:text-right">
            <div className="font-mono text-[24px] font-semibold ink-primary leading-none">
              {QUORA_HIGHLIGHTS.followers}
            </div>
            <div className="text-[12px] ink-tertiary mt-1">Followers</div>
          </div>
          <a
            href={QUORA_HIGHLIGHTS.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline btn-icon-right"
          >
            Visit Quora
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
          </a>
        </div>
      </section>
    </main>
  );
}
