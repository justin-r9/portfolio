import { Link, useLoaderData, useOutletContext } from "react-router";
import { FileDown } from "lucide-react";
import type { Route } from "./+types/_index";
import { PRODUCTS, LAB_ITEMS } from "~/data/projects";
import { TRAJECTORY, EVERYDAY_STACK } from "~/data/trajectory";
import { getLiveFeeds } from "~/lib/live-feeds.server";
import { buildMeta } from "~/lib/meta";
import HeroShaderCanvas from "~/components/HeroShaderCanvas";
import HeroBear3D from "~/components/HeroBear3D";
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
      "500L Medicine & Surgery student at UNEC building web products, campus marketplaces, solar calculators, and Python tools in Enugu.",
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

  const secondaryIndex = [
    {
      label: "Writing",
      title: "The 36°C Wallpaper Bug",
      desc: "Why a noisy wallpaper kept crashing my phone's AMOLED",
      href: "/writing/amoled-dsc-forensics",
      vtName: "essay-title-amoled",
    },
    {
      label: "Live",
      title: "The Iyidobi System Sizer",
      desc: "Browser-based Nigerian inverter, battery, and solar calculator",
      href: "/work/solar-sizer",
      vtName: "work-title-solar-sizer",
    },
    {
      label: "More",
      title: "The Native Grill & Python Tools",
      desc: "Astro 5 restaurant site, scipy research pipeline, and GPU audio queue",
      href: "/work",
    },
  ];

  return (
    <main>
      {/* 1. Hero with Raw WebGL Grainy Light Field + Interactive 3D Hoodie Polar Bear */}
      <section className="relative overflow-hidden">
        <HeroShaderCanvas />
        <div className="annual-container relative z-10 py-12 md:py-16 grid grid-cols-1 gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:items-center">
          <div>
            <h1 className="font-serif text-[clamp(2.75rem,5.4vw,4.5rem)] leading-[1.0] tracking-[-0.022em] ink-primary mb-5">
              I build web apps and study medicine in Enugu
            </h1>
            <p className="text-[16px] leading-[1.6] ink-secondary max-w-[46ch] mb-7">
              500L at UNEC. Campus marketplaces, public-health platforms, solar calculators, and
              Python tools built to stay fast on 3G.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/work" className="btn-accent">
                See my work
              </Link>
              <a href="/cv.pdf" download className="btn-outline btn-icon-left">
                <FileDown className="h-4 w-4" strokeWidth={1.85} />
                Download CV
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <HeroBear3D />
          </div>
        </div>
      </section>

      <div className="annual-container">
        {/* 2. Featured Work (visual lead, zero duplicate text list above) */}
        <section className="pt-8">
          <div className="rule-top-heavy pt-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] ink-primary">
                Featured work
              </h2>
              <Link
                to="/work"
                className="inline-flex min-h-10 items-center text-[14px] font-medium ink-accent no-underline hover:underline"
              >
                All {PRODUCTS.length} projects and {LAB_ITEMS.length} notes
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PRODUCTS.slice(0, 2).map((product) => (
                <Link
                  key={product.slug}
                  to={`/work/${product.slug}`}
                  className="group surface-plate rounded-[8px] overflow-hidden no-underline flex flex-col"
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
                        product.imageFit === "contain"
                          ? "object-contain"
                          : "object-cover object-top"
                      } img-outline`}
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] ink-tertiary mb-2 tnum">
                        <span>{product.status}</span>
                        <span>{product.year}</span>
                      </div>
                      <h3 className="font-serif text-[24px] leading-[1.1] ink-primary group-hover:text-[var(--accent)] transition-colors duration-150">
                        {product.title}
                      </h3>
                      <p className="text-[14px] ink-secondary leading-[1.58] mt-2">
                        {product.tagline}
                      </p>
                    </div>
                    <div className="pt-3 rule-top-hairline flex flex-wrap gap-1.5">
                      {product.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[12px] ink-secondary surface-sunken px-2 py-0.5 rounded-[4px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. More Work & Writing (non-duplicate compact index) */}
        <section className="pt-12">
          <div className="rule-top-hairline">
            {secondaryIndex.map((row) => (
              <Link
                key={row.href}
                to={row.href}
                className="index-row-link group grid grid-cols-1 gap-1.5 py-5 px-2 -mx-2 md:grid-cols-[1.15fr_1.15fr_84px] md:gap-6 md:items-baseline rule-hairline no-underline"
              >
                <span
                  className="font-serif text-[24px] leading-[1.12] ink-primary group-hover:text-[var(--accent)] transition-colors duration-150"
                  style={row.vtName ? { viewTransitionName: row.vtName } : undefined}
                >
                  {row.title}
                </span>
                <span className="text-[14px] leading-[1.55] ink-secondary">{row.desc}</span>
                <span className="text-[12px] font-medium ink-tertiary md:text-right">
                  {row.label}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Medicine & Leadership + Tools */}
        <section className="pt-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-5">
                <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] ink-primary">
                  Medicine &amp; leadership
                </h2>
              </div>
              <div className="rule-top-heavy divide-y divide-[var(--border-hairline)]">
                {TRAJECTORY.map((item) => (
                  <div
                    key={`${item.period}-${item.role}`}
                    className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1.5 sm:gap-5 py-4"
                  >
                    <span className="font-mono text-[12px] ink-tertiary tnum pt-0.5">
                      {item.period}
                    </span>
                    <div>
                      <div className="text-[16px] font-semibold ink-primary leading-snug">
                        {item.role}
                      </div>
                      <div className="text-[12px] font-medium ink-accent mt-0.5">{item.org}</div>
                      <p className="text-[14px] ink-secondary leading-[1.58] mt-1.5">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] ink-primary mb-5">
                Tools I use
              </h2>
              <div className="surface-plate rounded-[8px] p-5 divide-y divide-[var(--border-hairline)]">
                {EVERYDAY_STACK.map((group) => (
                  <div key={group.group} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="text-[12px] font-medium ink-tertiary mb-2">{group.group}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="text-[12px] ink-primary surface-sunken px-2 py-1 rounded-[4px]"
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
      </div>
    </main>
  );
}
