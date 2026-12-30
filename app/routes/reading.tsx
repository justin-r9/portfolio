import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { BOOKS } from "~/data/books";
import { buildMeta } from "~/lib/meta";

export function meta() {
  return buildMeta({
    title: "Reading — Chinonye Iyidobi",
    description: "Books I am reading and books I have finished.",
    path: "/reading",
    ogImage: "/og/default.png",
  });
}

export default function ReadingPage() {
  const reading = BOOKS.filter((b) => b.status === "reading");
  const finished = BOOKS.filter((b) => b.status === "finished");

  return (
    <main className="annual-container py-10 md:py-14">
      <Link
        to="/#off-duty"
        className="inline-flex min-h-10 items-center gap-1.5 text-[14px] ink-tertiary no-underline hover:text-[var(--accent)] mb-6"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.85} />
        Back home
      </Link>

      <header className="max-w-2xl mb-12">
        <h1 className="font-serif text-[clamp(2.75rem,5.2vw,4.25rem)] leading-[1.0] tracking-[-0.02em] ink-primary mb-3">
          Reading
        </h1>
        <p className="text-[16px] leading-[1.6] ink-secondary">
          Books I&apos;m currently reading and recent finishes.
        </p>
      </header>

      {reading.length > 0 && (
        <section className="mb-14">
          <div className="pb-3 rule-heavy mb-6">
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] ink-primary">
              Currently reading
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reading.map((book) => (
              <article key={book.id} className="surface-plate rounded-[8px] p-4 flex items-start gap-4">
                <img
                  src={book.cover}
                  alt={`${book.title} cover`}
                  width={64}
                  height={96}
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                  className="w-16 h-24 object-cover rounded-[4px] img-outline shrink-0 bg-[var(--bg-sunken)]"
                />
                <div className="min-w-0">
                  <h3 className="text-[16px] font-semibold leading-snug ink-primary break-words">
                    {book.title}
                  </h3>
                  <p className="text-[14px] ink-secondary mt-1">
                    {book.author}
                    {book.series ? ` (${book.series})` : ""}
                  </p>
                  <p className="font-mono text-[12px] ink-tertiary mt-1.5 tnum">{book.year}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-baseline justify-between gap-2 pb-3 rule-heavy mb-6">
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] ink-primary">
            Finished
          </h2>
          <span className="text-[12px] ink-tertiary tnum">
            {finished.length} {finished.length === 1 ? "book" : "books"}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {finished.map((book) => (
            <article key={book.id} className="surface-plate rounded-[8px] p-4 flex items-start gap-4">
              <img
                src={book.cover}
                alt={`${book.title} cover`}
                width={64}
                height={96}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.visibility = "hidden";
                }}
                className="w-16 h-24 object-cover rounded-[4px] img-outline shrink-0 bg-[var(--bg-sunken)]"
              />
              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold leading-snug ink-primary break-words">
                  {book.title}
                </h3>
                <p className="text-[14px] ink-secondary mt-1">
                  {book.author}
                  {book.series ? ` (${book.series})` : ""}
                </p>
                <p className="font-mono text-[12px] ink-tertiary mt-1.5 tnum">{book.year}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
