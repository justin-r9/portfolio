import { Link, useSearchParams } from "react-router";
import { ChevronDown, ChevronUp } from "lucide-react";
import { PRODUCTS, LAB_ITEMS } from "~/data/projects";
import { buildMeta } from "~/lib/meta";

export function meta() {
  return buildMeta({
    title: "Work — Chinonye Iyidobi",
    description:
      "Shipped web products (JFM, Medix Frontiers, Solar Sizer, Native Grill) plus Python pipelines and Android display forensics.",
    path: "/work",
    ogImage: "/og/default.png",
  });
}

export default function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const expandedId = searchParams.get("spec");

  function toggleSpec(id: string) {
    const next = new URLSearchParams(searchParams);
    if (expandedId === id) {
      next.delete("spec");
    } else {
      next.set("spec", id);
    }
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  return (
    <main className="annual-container py-12 md:py-16">
      <header className="max-w-3xl mb-12">
        <h1 className="font-serif text-[clamp(2.75rem,5.2vw,4.25rem)] leading-[1.0] tracking-[-0.02em] ink-primary mb-4">
          Work
        </h1>
        <p className="text-[16px] leading-[1.6] ink-secondary max-w-[60ch]">
          Web products I designed and shipped, followed by Python pipelines and hardware debugging
          notes.
        </p>
      </header>

      {/* Shipped Products */}
      <section className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 rule-heavy">
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] ink-primary">
            Products &amp; sites
          </h2>
          <span className="text-[12px] ink-tertiary tnum">
            {PRODUCTS.length} {PRODUCTS.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]">
          {PRODUCTS.map((product) => (
            <article
              key={product.slug}
              className="py-10 grid grid-cols-1 gap-7 lg:grid-cols-[1.08fr_0.92fr] lg:items-center"
            >
              <Link
                to={`/work/${product.slug}`}
                className="block rounded-[8px] overflow-hidden surface-sunken img-outline group"
              >
                <div
                  className={`${
                    product.slug === "jfm" ? "aspect-[1200/630]" : "aspect-[16/10]"
                  } w-full overflow-hidden ${
                    product.slug === "solar-sizer" ? "p-3 sm:p-4" : ""
                  }`}
                  style={
                    product.slug === "solar-sizer"
                      ? undefined
                      : product.imageBg
                        ? { backgroundColor: product.imageBg }
                        : undefined
                  }
                >
                  <img
                    src={product.desktopImage}
                    alt={`${product.title} interface preview`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.opacity = "0";
                    }}
                    style={{ viewTransitionName: `work-plate-${product.slug}` }}
                    className={`h-full w-full ${
                      product.slug === "solar-sizer"
                        ? "object-contain rounded-[4px] img-outline bg-[#FAF9F5]"
                        : product.imageFit === "contain"
                          ? "object-contain"
                          : "object-cover object-top"
                    }`}
                  />
                </div>
              </Link>

              <div className="flex flex-col items-start">
                <div className="text-[12px] tnum mb-2 flex items-center gap-3">
                  <span className={product.status === "Live" ? "ink-accent font-medium" : "ink-tertiary"}>
                    {product.status}
                  </span>
                  <span className="ink-tertiary">{product.year}</span>
                </div>

                <Link to={`/work/${product.slug}`} className="inline-flex min-h-10 items-center no-underline group">
                  <h3
                    className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.06] ink-primary group-hover:text-[var(--accent)] transition-colors duration-150"
                    style={{ viewTransitionName: `work-title-${product.slug}` }}
                  >
                    {product.title}
                  </h3>
                </Link>

                <p className="text-[16px] ink-secondary leading-[1.6] mt-3 max-w-[54ch]">
                  {product.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4 mb-6">
                  {product.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="text-[12px] surface-sunken ink-secondary px-2 py-0.5 rounded-[4px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link to={`/work/${product.slug}`} className="btn-ink">
                    View project
                  </Link>
                  {product.liveUrl && (
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      Visit live site
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Systems, AI & Hardware Lab */}
      <section id="lab" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 rule-heavy">
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] ink-primary">
            Systems, AI &amp; hardware
          </h2>
          <span className="text-[12px] ink-tertiary tnum">
            {LAB_ITEMS.length} {LAB_ITEMS.length === 1 ? "technical note" : "technical notes"}
          </span>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]">
          {LAB_ITEMS.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <div key={item.id} className="py-6">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.15fr_1.4fr_auto] md:items-start md:gap-5">
                  <div>
                    <div className="text-[12px] font-medium ink-accent mb-1">
                      {item.kind}
                    </div>
                    <h3 className="font-serif text-[24px] leading-[1.1] ink-primary">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[14px] ink-secondary leading-[1.58]">{item.summary}</p>
                  <div className="flex items-center gap-2 pt-1">
                    {item.href && (
                      <Link
                        to={item.href}
                        className="btn-ink min-h-10 px-4 whitespace-nowrap"
                      >
                        {item.hrefLabel ?? "Read"}
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleSpec(item.id)}
                      aria-expanded={isOpen}
                      className="btn-outline btn-icon-right min-h-10 whitespace-nowrap"
                    >
                      {isOpen ? "Hide details" : "Details"}
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.85} />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.85} />
                      )}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-5 surface-plate rounded-[8px] p-5 md:p-6 grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                    <div>
                      <h4 className="text-[12px] font-medium ink-tertiary mb-3">
                        Specs
                      </h4>
                      <dl className="m-0 divide-y divide-[var(--border-hairline)]">
                        {item.specs.map((spec) => (
                          <div key={spec.label} className="py-2.5 flex justify-between gap-4 text-[14px]">
                            <dt className="ink-secondary shrink-0">{spec.label}</dt>
                            <dd className="m-0 font-mono text-[12px] font-medium ink-primary text-right tnum min-w-0 break-words">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[12px] surface-sunken ink-secondary px-2 py-0.5 rounded-[4px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-[12px] font-medium ink-tertiary mb-2.5">
                          How it works
                        </h4>
                        <ul className="space-y-2 list-disc pl-5 text-[14px] ink-secondary leading-[1.58]">
                          {item.architecture.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-[12px] font-medium ink-tertiary mb-2">
                          Results
                        </h4>
                        <ul className="space-y-1.5 list-disc pl-5 text-[14px] ink-primary leading-[1.55]">
                          {item.outcomes.map((o) => (
                            <li key={o}>{o}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
