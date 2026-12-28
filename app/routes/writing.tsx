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
        <h1 className="font-serif text-[clamp(2.6rem,5.2vw,4.25rem)] leading-[1.0] tracking-[-0.02em] ink-primary mb-4">
          Writing
        </h1>
        <p className="text-[16.5px] leading-[1.6] ink-secondary max-w-[60ch]">
          Debugging write-ups hosted here, plus my older Quora archive.
        </p>
      </header>

      {/* Featured Essay */}
      <section className="rule-top-heavy rule-hairline py-10 mb-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
        <div>
          <div className="text-[13px] tnum mb-3 flex flex-wrap gap-3">
            <span className="ink-tertiary">{AMOLED_POSTMORTEM.published}</span>
            <span className="ink-tertiary">{AMOLED_POSTMORTEM.readTime}</span>
          </div>
          <Link to="/writing/amoled-dsc-forensics" className="no-underline group">
            <h2
              className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.02] ink-primary group-hover:text-[var(--accent)] transition-colors duration-150"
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
                className="text-[12px] surface-sunken ink-secondary px-2 py-0.5 rounded-[3px]"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link to="/writing/amoled-dsc-forensics" className="btn-ink">
            Read postmortem
          </Link>
        </div>

        <dl className="surface-plate rounded-[6px] p-5 m-0 grid grid-cols-2 gap-4 tnum">
          {AMOLED_POSTMORTEM.summaryMetrics.map((m) => (
            <div key={m.label} className="border-b border-[var(--border-hairline)] pb-3 last:border-b-0">
              <dt className="text-[12px] ink-tertiary mb-1">{m.label}</dt>
              <dd className="m-0 font-mono text-[20px] font-semibold ink-primary leading-tight">
                {m.value}
              </dd>
              <div className="text-[12px] ink-secondary mt-1">{m.note}</div>
            </div>
          ))}
        </dl>
      </section>

      {/* Quora Archive */}
      <section className="surface-plate rounded-[6px] p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <div className="text-[13px] ink-tertiary mb-2">
            Quora (@{QUORA_HIGHLIGHTS.username})
          </div>
          <h2 className="font-serif text-[32px] leading-[1.06] ink-primary mb-2">
            Over {QUORA_HIGHLIGHTS.totalViews} views across technology, medicine, and reasoning
          </h2>
          <p className="text-[15px] ink-secondary max-w-[54ch]">
            A few years of answering technical and general-interest questions plainly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-5 shrink-0">
          <div className="flex gap-6 tnum">
            <div>
              <div className="font-mono text-[24px] font-semibold ink-primary leading-none">
                {QUORA_HIGHLIGHTS.totalViews}
              </div>
              <div className="text-[12px] ink-tertiary mt-1">Total views</div>
            </div>
            <div>
              <div className="font-mono text-[24px] font-semibold ink-primary leading-none">
                {QUORA_HIGHLIGHTS.followers}
              </div>
              <div className="text-[12px] ink-tertiary mt-1">Followers</div>
            </div>
          </div>
          <a
            href={QUORA_HIGHLIGHTS.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Visit Quora profile
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </a>
        </div>
      </section>
    </main>
  );
}
