import { Link } from "react-router";
import { buildMeta } from "~/lib/meta";

export function meta() {
  return buildMeta({
    title: "Page not found — Chinonye Iyidobi",
    description: "The requested page does not exist on iyidobi.com.",
  });
}

export function loader() {
  return new Response(null, { status: 404 });
}

export default function NotFoundRoute() {
  return (
    <main className="annual-container py-24">
      <div className="max-w-xl">
        <p className="font-mono text-[12px] ink-accent mb-3 tnum">404</p>
        <h1 className="font-serif text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.98] ink-primary mb-4">
          Page not found
        </h1>
        <p className="text-[16px] ink-secondary leading-[1.6] mb-8">
          That link moved or was removed when the site was rebuilt (Photography and Studio were
          retired).
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="btn-ink">
            Return home
          </Link>
          <Link to="/work" className="btn-outline">
            Browse Work
          </Link>
        </div>
      </div>
    </main>
  );
}
