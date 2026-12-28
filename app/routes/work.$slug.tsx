import { Link, useLoaderData } from "react-router";
import { ArrowLeft, ExternalLink, Github, Lock } from "lucide-react";
import type { Route } from "./+types/work.$slug";
import { PRODUCTS, getProductBySlug } from "~/data/projects";
import { buildMeta } from "~/lib/meta";

export function loader({ params }: Route.LoaderArgs) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    throw new Response("Project not found", { status: 404 });
  }
  const idx = PRODUCTS.findIndex((p) => p.slug === product.slug);
  const next = PRODUCTS[(idx + 1) % PRODUCTS.length];
  return { product, next };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data?.product) {
    return buildMeta({ title: "Not found — Chinonye Iyidobi", description: "Project not found." });
  }
  const { product } = data;
  return buildMeta({
    title: `${product.title} — Chinonye Iyidobi`,
    description: product.summary,
    path: `/work/${product.slug}`,
    ogImage: product.ogImage,
    type: "article",
  });
}

export default function WorkDetailPage() {
  const { product, next } = useLoaderData<typeof loader>();

  return (
    <main className="annual-container py-10 md:py-14">
      <Link
        to="/work"
        className="inline-flex items-center gap-1.5 text-[13px] ink-tertiary no-underline hover:text-[var(--accent)] mb-8"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
        Back to work
      </Link>

      {/* Header */}
      <header className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end pb-10 rule-heavy">
        <div>
          <div className="text-[13px] tnum mb-3 flex items-center gap-3">
            <span className="ink-accent font-medium">{product.status}</span>
            <span className="ink-tertiary">{product.year}</span>
          </div>
          <h1
            className="font-serif text-[clamp(2.5rem,5.2vw,4.3rem)] leading-[0.98] tracking-[-0.02em] ink-primary"
            style={{ viewTransitionName: `work-title-${product.slug}` }}
          >
            {product.title}
          </h1>
          <p className="text-[17px] leading-[1.6] ink-secondary max-w-[56ch] mt-4">
            {product.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 lg:justify-end">
          {product.liveUrl && (
            <a
              href={product.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ink"
            >
              Visit live site
              <ExternalLink className="h-4 w-4" strokeWidth={1.8} />
            </a>
          )}
          {product.repoUrl ? (
            <a
              href={product.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Github className="h-4 w-4" strokeWidth={1.8} />
              Source code
            </a>
          ) : product.repoNote ? (
            <span className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-[4px] border border-[var(--border-hairline)] surface-sunken text-[13px] ink-tertiary">
              <Lock className="h-3.5 w-3.5" strokeWidth={1.8} />
              {product.repoNote}
            </span>
          ) : null}
        </div>
      </header>

      {/* Primary Preview */}
      <figure className="my-10 m-0">
        <div
          className="rounded-[6px] overflow-hidden surface-sunken img-outline aspect-[16/9] md:aspect-[16/8.6]"
          style={product.imageBg ? { backgroundColor: product.imageBg } : undefined}
        >
          <img
            src={product.desktopImage}
            alt={`${product.title} desktop view`}
            width={1440}
            height={810}
            onError={(e) => {
              e.currentTarget.style.opacity = "0";
            }}
            style={{ viewTransitionName: `work-plate-${product.slug}` }}
            className={`w-full h-full ${
              product.imageFit === "contain" ? "object-contain" : "object-cover object-top"
            }`}
          />
        </div>
      </figure>

      {/* Key Numbers */}
      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6 rule-top-hairline rule-hairline m-0">
        {product.metrics.map((m) => (
          <div key={m.label}>
            <dt className="text-[12px] ink-tertiary mb-1">{m.label}</dt>
            <dd className="m-0 font-mono text-[14px] font-semibold ink-primary tnum">
              {m.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Write-up + Design Tokens */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] py-12">
        <div className="space-y-8">
          <section>
            <h2 className="font-serif text-[30px] leading-[1.1] ink-primary mb-3">
              The problem
            </h2>
            <p className="text-[16px] leading-[1.68] ink-secondary max-w-[65ch]">
              {product.problem}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[30px] leading-[1.1] ink-primary mb-4">
              How it&apos;s built
            </h2>
            <ul className="space-y-3 list-disc pl-5 text-[15.5px] leading-[1.62] ink-secondary max-w-[65ch]">
              {product.architecture.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-[30px] leading-[1.1] ink-primary mb-4">
              Key decisions
            </h2>
            <div className="space-y-4">
              {product.decisions.map((d) => (
                <div key={d.title} className="surface-plate rounded-[6px] p-5">
                  <h3 className="text-[16px] font-semibold ink-primary mb-1.5">{d.title}</h3>
                  <p className="text-[14.5px] leading-[1.6] ink-secondary">{d.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Palette & Typography Sidebar */}
        <aside className="space-y-6">
          <div className="surface-plate rounded-[6px] p-5">
            <h2 className="text-[12.5px] font-medium ink-tertiary mb-4">Palette</h2>
            <div className="space-y-3">
              {product.palette.map((sw) => (
                <div key={sw.hex} className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-[4px] img-outline shrink-0"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-semibold ink-primary flex items-center justify-between gap-2">
                      <span>{sw.name}</span>
                      <span className="font-mono text-[11.5px] ink-tertiary tnum">{sw.hex}</span>
                    </div>
                    <div className="text-[12px] ink-secondary">{sw.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-plate rounded-[6px] p-5">
            <h2 className="text-[12.5px] font-medium ink-tertiary mb-4">Typography</h2>
            <div className="space-y-3 divide-y divide-[var(--border-hairline)]">
              {product.typography.map((t) => (
                <div key={t.role} className="pt-3 first:pt-0">
                  <div className="text-[12px] ink-tertiary">{t.role}</div>
                  <div className="text-[15px] font-semibold ink-primary mt-0.5">{t.face}</div>
                  <div className="text-[12.5px] ink-secondary mt-0.5">{t.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-plate rounded-[6px] p-5">
            <h2 className="text-[12.5px] font-medium ink-tertiary mb-3">Stack</h2>
            <div className="flex flex-wrap gap-1.5">
              {product.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[12px] surface-sunken ink-primary px-2 py-1 rounded-[3px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Optional Mobile / Secondary Image */}
      {(product.mobileImage || product.extraImage) && (
        <section className="py-8 rule-top-hairline grid grid-cols-1 gap-6 md:grid-cols-2 items-start">
          {product.mobileImage && (
            <figure className="m-0 max-w-[340px]">
              <div className="rounded-[6px] overflow-hidden img-outline surface-sunken aspect-[9/15]">
                <img
                  src={product.mobileImage}
                  alt={`${product.title} mobile view`}
                  width={390}
                  height={650}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0";
                  }}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="text-[12.5px] ink-tertiary mt-2.5">
                {product.mobileCaption || `Mobile layout (${product.shortTitle})`}
              </figcaption>
            </figure>
          )}
          {product.extraImage && (
            <figure className="m-0">
              <div className="rounded-[6px] overflow-hidden img-outline surface-sunken aspect-[4/3]">
                <img
                  src={product.extraImage}
                  alt={product.extraCaption || product.title}
                  width={960}
                  height={720}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0";
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.extraCaption && (
                <figcaption className="text-[12.5px] ink-tertiary mt-2.5">
                  {product.extraCaption}
                </figcaption>
              )}
            </figure>
          )}
        </section>
      )}

      {/* Next Project */}
      <nav className="mt-10 pt-8 rule-top-heavy flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="text-[12.5px] ink-tertiary mb-1">Next project</div>
          <Link
            to={`/work/${next.slug}`}
            className="font-serif text-[clamp(2rem,3.5vw,2.75rem)] leading-[1.05] ink-primary no-underline hover:text-[var(--accent)] transition-colors duration-150"
          >
            {next.title}
          </Link>
        </div>
        <Link to={`/work/${next.slug}`} className="btn-outline shrink-0">
          View {next.shortTitle}
        </Link>
      </nav>
    </main>
  );
}
