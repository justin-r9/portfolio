import { Link, useLoaderData, useOutletContext } from "react-router";
import { FileDown } from "lucide-react";
import type { Route } from "./+types/_index";
import { PRODUCTS, LAB_ITEMS } from "~/data/projects";
import { TRAJECTORY, EVERYDAY_STACK } from "~/data/trajectory";
import { getLiveFeeds } from "~/lib/live-feeds.server";
import { buildMeta } from "~/lib/meta";
import OffDutyColophon from "~/components/OffDutyColophon";

export function headers() {
  return {
    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    Pragma: "no-cache",
  };
}

export function meta() {
  return buildMeta({
    title: "Chinonye Iyidobi — Web Developer & Medical Student",
    description:
      "500L Medicine & Surgery student at UNEC building web products, campus marketplaces, solar sizing tools, and Python pipelines in Enugu.",
    path: "/",
    ogImage: "/og/default.png",
  });
}

export async function loader(_args: Route.LoaderArgs) {
  return getLiveFeeds();
}

export default function HomePage() {
  const { barcaMatches, lichess, hasFallback } = useLoaderData<typeof loader>();
  const { openJersey } = useOutletContext<{ openJersey: () => void }>();

  const featuredIndex = [
    {
      label: "Live",
      accent: true,
      title: "JFM Campus Marketplace",
      desc: "Campus classifieds for UNEC students",
      href: "/work/jfm",
      vtName: "work-title-jfm",
    },
    {
      label: "Pre-launch",
      accent: false,
      title: "Medix Frontiers & Press",
      desc: "Public-health archive and CMS for UNEC",
      href: "/work/medix",
      vtName: "work-title-medix",
    },
    {
      label: "Writing",
      accent: false,
      title: "The 36°C Wallpaper Bug",
      desc: "Why a noisy wallpaper kept crashing my phone's AMOLED",
      href: "/writing/amoled-dsc-forensics",
      vtName: "essay-title-amoled",
    },
    {
      label: "More",
      accent: false,
      title: "Solar Sizer, Native Grill & Tools",
      desc: "Solar calculator, restaurant site, and Python pipelines",
      href: "/work",
    },
  ];

  return (
    <main className="annual-container">
      {/* 1. Hero */}
      <section className="py-12 md:py-16 grid grid-cols-1 gap-8 lg:grid-cols-[1.32fr_0.68fr] lg:items-end">
        <div>
          <h1 className="font-serif text-[clamp(2.85rem,6vw,4.75rem)] leading-[0.98] tracking-[-0.022em] ink-primary">
            I build web apps and study medicine in Enugu
          </h1>
        </div>
        <div className="lg:pb-2">
          <p className="text-[16px] leading-[1.6] ink-secondary max-w-[44ch] mb-6">
            500L Medicine &amp; Surgery at UNEC. I design and code websites, campus marketplaces,
            and Python tools.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/work" className="btn-ink">
              See my work
            </Link>
            <a href="/cv.pdf" download className="btn-outline">
              <FileDown className="h-4 w-4" strokeWidth={1.8} />
              Download CV
            </a>
          </div>
        </div>
      </section>

      {/* 2. Selected Work List */}
      <section className="pt-8">
        <div className="rule-top-heavy">
          {featuredIndex.map((row) => (
            <Link
              key={row.href}
              to={row.href}
              className="index-row-link group grid grid-cols-1 gap-1.5 py-5 px-2 -mx-2 md:grid-cols-[1.15fr_1fr_92px] md:gap-6 md:items-baseline rule-hairline no-underline"
            >
              <span
                className="font-serif text-[clamp(1.65rem,2.4vw,2rem)] leading-[1.06] ink-primary group-hover:text-[var(--accent)] transition-colors duration-150"
                style={row.vtName ? { viewTransitionName: row.vtName } : undefined}
              >
                {row.title}
              </span>
              <span className="text-[14.5px] leading-[1.5] ink-secondary">{row.desc}</span>
              <span
                className={`text-[12.5px] font-medium md:text-right ${
                  row.accent ? "ink-accent" : "ink-tertiary"
                }`}
              >
                {row.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Work Previews */}
      <section className="pt-14">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
          <h2 className="font-serif text-[clamp(1.9rem,3vw,2.4rem)] leading-[1.08] ink-primary">
            Featured work
          </h2>
          <Link
            to="/work"
            className="text-[13.5px] font-medium ink-accent no-underline hover:underline"
          >
            All {PRODUCTS.length} projects and {LAB_ITEMS.length} technical notes
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PRODUCTS.slice(0, 2).map((product) => (
            <Link
              key={product.slug}
              to={`/work/${product.slug}`}
              className="group surface-plate rounded-[6px] overflow-hidden no-underline flex flex-col"
            >
              <div
                className="aspect-[16/10] w-full overflow-hidden surface-sunken"
                style={product.imageBg ? { backgroundColor: product.imageBg } : undefined}
              >
                <img
                  src={product.desktopImage}
                  alt={`${product.title} preview`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0";
                  }}
                  style={{ viewTransitionName: `work-plate-${product.slug}` }}
                  className={`h-full w-full ${
                    product.imageFit === "contain" ? "object-contain" : "object-cover object-top"
                  } img-outline`}
                />
              </div>
              <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[12px] ink-tertiary mb-2 tnum">
                    <span>{product.status}</span>
                    <span>{product.year}</span>
                  </div>
                  <h3 className="font-serif text-[26px] leading-[1.08] ink-primary group-hover:text-[var(--accent)] transition-colors duration-150">
                    {product.title}
                  </h3>
                  <p className="text-[14.5px] ink-secondary leading-[1.55] mt-2">
                    {product.tagline}
                  </p>
                </div>
                <div className="pt-3 rule-top-hairline flex flex-wrap gap-1.5">
                  {product.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[12px] ink-secondary surface-sunken px-2 py-0.5 rounded-[3px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Background & Tools */}
      <section className="pt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="mb-5">
              <h2 className="font-serif text-[clamp(1.9rem,3vw,2.4rem)] leading-[1.08] ink-primary">
                Medicine &amp; leadership
              </h2>
            </div>
            <div className="rule-top-heavy divide-y divide-[var(--border-hairline)]">
              {TRAJECTORY.map((item) => (
                <div
                  key={`${item.period}-${item.role}`}
                  className="grid grid-cols-1 sm:grid-cols-[136px_1fr] gap-1.5 sm:gap-5 py-4"
                >
                  <span className="font-mono text-[12px] ink-tertiary tnum pt-0.5">
                    {item.period}
                  </span>
                  <div>
                    <div className="text-[15.5px] font-semibold ink-primary">{item.role}</div>
                    <div className="text-[12.5px] ink-accent mt-0.5">{item.org}</div>
                    <p className="text-[14px] ink-secondary leading-[1.55] mt-1.5">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-[clamp(1.9rem,3vw,2.4rem)] leading-[1.08] ink-primary mb-5">
              Tools I use
            </h2>
            <div className="surface-plate rounded-[6px] p-5 divide-y divide-[var(--border-hairline)]">
              {EVERYDAY_STACK.map((group) => (
                <div key={group.group} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="text-[12px] font-medium ink-tertiary mb-2">
                    {group.group}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="text-[12.5px] ink-primary surface-sunken px-2 py-1 rounded-[3px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Off-Duty */}
      <OffDutyColophon
        barcaMatches={barcaMatches}
        lichess={lichess}
        hasFallback={hasFallback}
        onOpenJersey={openJersey}
      />
    </main>
  );
}
