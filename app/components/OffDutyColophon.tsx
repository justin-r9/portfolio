import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Shirt } from "lucide-react";
import { BOOKS } from "~/data/books";
import type { BarcaMatch, LichessStats, LiveFeedsPayload } from "~/lib/live-feeds.server";
import ChessBoardSvg from "~/components/ChessBoardSvg";

interface OffDutyColophonProps {
  barcaMatches: BarcaMatch[];
  lichess: LichessStats;
  hasFallback?: boolean;
  onOpenJersey: () => void;
}

const MIN_REFRESH_INTERVAL_MS = 15_000;
const POLL_INTERVAL_MS = 60_000;

function compactFixture(fixture: string): string {
  return fixture.replace(/\bBarcelona\b/g, "Barça");
}

export default function OffDutyColophon({
  barcaMatches,
  lichess,
  hasFallback = false,
  onOpenJersey,
}: OffDutyColophonProps) {
  const [liveBarca, setLiveBarca] = useState<BarcaMatch[]>(barcaMatches);
  const [liveLichess, setLiveLichess] = useState<LichessStats>(lichess);
  const lastFetchRef = useRef<number>(hasFallback ? 0 : Date.now());
  const inFlightRef = useRef<boolean>(false);

  useEffect(() => {
    setLiveBarca(barcaMatches);
  }, [barcaMatches]);

  useEffect(() => {
    setLiveLichess(lichess);
  }, [lichess]);

  useEffect(() => {
    let active = true;

    async function refreshFeeds(force = false) {
      if (inFlightRef.current) return;
      const now = Date.now();
      if (!force && now - lastFetchRef.current < MIN_REFRESH_INTERVAL_MS) return;

      inFlightRef.current = true;
      lastFetchRef.current = now;
      try {
        const res = await fetch("/api/live-feeds", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json().catch(() => null)) as LiveFeedsPayload | null;
        if (!active || !data) return;

        if (!data.barcaIsFallback && Array.isArray(data.barcaMatches) && data.barcaMatches.length > 0) {
          setLiveBarca(data.barcaMatches);
        }
        if (!data.lichessIsFallback && data.lichess) {
          setLiveLichess(data.lichess);
        }
      } catch {
        // keep last valid snapshot until next refresh
      } finally {
        inFlightRef.current = false;
      }
    }

    if (hasFallback) {
      void refreshFeeds(true);
    }

    function handleVisibilityOrFocus() {
      if (document.visibilityState === "visible") {
        void refreshFeeds(false);
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityOrFocus);
    window.addEventListener("focus", handleVisibilityOrFocus);
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void refreshFeeds(false);
      }
    }, POLL_INTERVAL_MS);

    return () => {
      active = false;
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      window.clearInterval(intervalId);
    };
  }, [hasFallback]);

  return (
    <section id="off-duty" className="pt-16 scroll-mt-24">
      <div className="mb-6">
        <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.08] tracking-[-0.015em] ink-primary">
          Off-Duty
        </h2>
      </div>

      {/* Asymmetric 3-column grid so Barça fixtures breathe without truncating */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.32fr_1.02fr_0.92fr]">
        {/* 1. FC Barcelona (Last 5 Matches + Buy me a jersey) */}
        <article className="barca-surface rounded-[8px] overflow-hidden flex flex-col justify-between min-w-0">
          <div className="barca-stripe" />
          <div className="p-5 flex flex-col flex-1 justify-between gap-5">
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-4">
                <h3 className="font-serif text-[24px] leading-none text-white">
                  FC Barcelona
                </h3>
                <span className="text-[12px] text-[#cbd5e1] tnum">
                  Last 5 matches
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {liveBarca.length === 0 ? (
                  <p className="py-4 text-[14px] text-[#cbd5e1]">
                    Recent FC Barcelona fixtures are temporarily unavailable.
                  </p>
                ) : (
                  liveBarca.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-2.5 py-2 text-[14px] tnum"
                    >
                      <span className="font-mono text-[12px] text-[#cbd5e1] w-14 shrink-0 whitespace-nowrap">
                        {m.dateLabel}
                      </span>
                      <span className="font-mono text-[12px] text-[#94a3b8] uppercase w-8 shrink-0 whitespace-nowrap">
                        {m.competition}
                      </span>
                      <span
                        title={m.fixture}
                        className="flex-1 min-w-0 truncate text-[#f8fafc] font-medium"
                      >
                        {compactFixture(m.fixture)}
                      </span>
                      <span className="font-mono text-[12px] text-[#e2e8f0] shrink-0 whitespace-nowrap">
                        {m.score}
                      </span>
                      <span
                        className={`font-mono text-[12px] font-semibold px-1.5 py-0.5 rounded-[4px] shrink-0 whitespace-nowrap ${
                          m.result === "LIVE"
                            ? "bg-[#a50044] text-[#facc15]"
                            : m.result === "W"
                              ? "bg-[#dfb62a]/20 text-[#facc15]"
                              : m.result === "D"
                                ? "bg-white/15 text-[#e2e8f0]"
                                : "bg-[#ef4444]/25 text-[#fca5a5]"
                        }`}
                      >
                        {m.result}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenJersey}
              className="barca-gold-btn w-full text-[14px]"
            >
              <Shirt className="h-4 w-4 shrink-0" strokeWidth={1.85} />
              Buy me a jersey (Pedri #8)
            </button>
          </div>
        </article>

        {/* 2. Reading (links to /reading for full list) */}
        <article className="surface-plate rounded-[8px] p-5 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-serif text-[24px] leading-none ink-primary">
                <Link
                  to="/reading"
                  className="inline-flex min-h-10 items-center -my-2 ink-primary no-underline hover:text-[var(--accent)]"
                >
                  Reading
                </Link>
              </h3>
              <Link
                to="/reading"
                className="inline-flex min-h-10 items-center -my-2 px-1 text-[12px] font-medium ink-accent no-underline hover:underline"
              >
                All books
              </Link>
            </div>

            <ul className="list-none p-0 m-0 divide-y divide-[var(--border-hairline)]">
              {BOOKS.slice(0, 4).map((book) => (
                <li key={book.id} className="py-2.5 first:pt-0 last:pb-0">
                  <Link
                    to="/reading"
                    className="group flex min-h-11 items-start gap-3 no-underline"
                  >
                    <img
                      src={book.cover}
                      alt={`${book.title} cover`}
                      width={36}
                      height={54}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.visibility = "hidden";
                      }}
                      className="w-9 h-[54px] object-cover rounded-[4px] img-outline shrink-0 bg-[var(--bg-sunken)]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[14px] font-semibold leading-snug ink-primary group-hover:text-[var(--accent)] transition-colors duration-150 break-words">
                            {book.title}
                          </div>
                          <div className="text-[12px] ink-secondary mt-0.5 break-words">
                            {book.author}
                            {book.series ? ` (${book.series})` : ""}
                          </div>
                        </div>
                        {book.status === "reading" && (
                          <span className="shrink-0 whitespace-nowrap text-[12px] font-medium px-2 py-0.5 rounded-[4px] bg-[var(--accent-soft)] ink-accent">
                            Reading
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* 3. Live Chess (Pure SVG board, zero animated GIFs) */}
        <article className="surface-plate rounded-[8px] p-5 flex flex-col justify-between gap-4 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-[24px] leading-none ink-primary">Chess</h3>
            <a
              href={liveLichess.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center -my-2 px-1 gap-0.5 font-mono text-[12px] ink-accent no-underline hover:underline"
            >
              @{liveLichess.username}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {liveLichess.latestGame && (
              <div className="shrink-0">
                <ChessBoardSvg
                  squares={liveLichess.latestGame.squares}
                  playerColor={liveLichess.latestGame.playerColor}
                />
              </div>
            )}
            <dl className="m-0 flex flex-col gap-2.5 tnum min-w-0">
              <div>
                <dt className="text-[12px] ink-tertiary">Bullet</dt>
                <dd className="m-0 font-mono text-[24px] font-semibold ink-primary leading-tight">
                  {liveLichess.bullet}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] ink-tertiary">Blitz</dt>
                <dd className="m-0 font-mono text-[24px] font-semibold ink-primary leading-tight">
                  {liveLichess.blitz}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] ink-tertiary">Rapid</dt>
                <dd className="m-0 font-mono text-[24px] font-semibold ink-primary leading-tight">
                  {liveLichess.rapid}
                </dd>
              </div>
            </dl>
          </div>

          {liveLichess.latestGame && (
            <a
              href={`https://lichess.org/${liveLichess.latestGame.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-2 rule-top-hairline flex min-h-10 items-center justify-between gap-2 text-[12px] ink-secondary no-underline hover:text-[var(--accent)] transition-colors duration-150"
            >
              <span
                title={liveLichess.latestGame.opening}
                className="truncate min-w-0"
              >
                {liveLichess.latestGame.opening} ({liveLichess.latestGame.movesCount} ply)
              </span>
              <span className="font-mono text-[12px] font-semibold shrink-0">
                {liveLichess.latestGame.outcome}
              </span>
            </a>
          )}
        </article>
      </div>
    </section>
  );
}
