export interface BarcaMatch {
  id: string;
  dateLabel: string;
  competition: string;
  fixture: string;
  score: string;
  result: "W" | "D" | "L" | "LIVE";
}

export interface LichessStats {
  username: string;
  url: string;
  bullet: number | string;
  blitz: number | string;
  rapid: number | string;
  latestGame?: {
    id: string;
    perf: string;
    opponent: string;
    opening: string;
    outcome: "WON" | "LOST" | "DRAW";
    movesCount: number;
    playerColor: "white" | "black";
    squares: (string | null)[][]; // 8x8 from rank 8 (row 0) to rank 1 (row 7)
  };
}

export interface LiveFeedsPayload {
  barcaMatches: BarcaMatch[];
  lichess: LichessStats;
  barcaIsFallback: boolean;
  lichessIsFallback: boolean;
  hasFallback: boolean;
  fetchedAt: string;
}

const FALLBACK_BARCA_MATCHES: BarcaMatch[] = [
  { id: "fb-1", dateLabel: "19 Dec", competition: "LAL", fixture: "Barcelona vs Real Sociedad", score: "3–0", result: "W" },
  { id: "fb-2", dateLabel: "15 Dec", competition: "CDR", fixture: "Real Zaragoza vs Barcelona", score: "0–3", result: "W" },
  { id: "fb-3", dateLabel: "12 Dec", competition: "LAL", fixture: "Málaga vs Barcelona", score: "0–6", result: "W" },
  { id: "fb-4", dateLabel: "08 Dec", competition: "UCL", fixture: "Barcelona vs Man City", score: "2–1", result: "W" },
  { id: "fb-5", dateLabel: "05 Dec", competition: "LAL", fixture: "Barcelona vs Celta Vigo", score: "4–1", result: "W" },
];

const FALLBACK_LICHESS: LichessStats = {
  username: "justinr9",
  url: "https://lichess.org/@/justinr9",
  bullet: 1046,
  blitz: 1017,
  rapid: 975,
  latestGame: {
    id: "r3XwkHJc",
    perf: "bullet",
    opponent: "Alex88dva",
    opening: "Queen's Pawn Game: London System",
    outcome: "LOST",
    movesCount: 57,
    playerColor: "black",
    squares: [
      ["r", "n", "b", "q", "k", "b", null, "r"],
      ["p", "p", "p", null, "p", "p", "p", "p"],
      [null, null, null, null, null, "n", null, null],
      [null, null, null, "p", null, null, null, null],
      [null, null, null, "P", null, "B", null, null],
      [null, null, null, null, "P", "N", null, null],
      ["P", "P", "P", null, null, "P", "P", "P"],
      ["R", "N", null, "Q", "K", "B", null, "R"],
    ],
  },
};

const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
const FRIENDLY_SLUGS = new Set(["club.friendly", "esp.joan_gamper"]);

type CloudflareRequestInit = RequestInit & {
  cf?: Record<string, unknown>;
};

async function fetchLive(url: string, init?: RequestInit): Promise<Response> {
  const headers = new Headers(init?.headers);
  if (!headers.has("Cache-Control")) headers.set("Cache-Control", "no-cache");
  if (!headers.has("Accept")) headers.set("Accept", "application/json");
  if (!headers.has("User-Agent")) {
    headers.set("User-Agent", "Mozilla/5.0");
  }

  const reqInit: CloudflareRequestInit = {
    ...init,
    headers,
    signal: AbortSignal.timeout(6000),
    cf: { cacheTtl: 0, cacheEverything: false },
  };
  return fetch(url, reqInit);
}

function parseFenBoard(fen: string): (string | null)[][] {
  const rows = fen.split(" ")[0].split("/");
  return rows.map((row) => {
    const out: (string | null)[] = [];
    for (const ch of row) {
      const n = Number(ch);
      if (Number.isInteger(n) && n >= 1 && n <= 8) {
        for (let i = 0; i < n; i++) out.push(null);
      } else {
        out.push(ch);
      }
    }
    return out;
  });
}

function replayMovesBasic(sanMoves: string[]): (string | null)[][] {
  const board = parseFenBoard(START_FEN);
  void sanMoves;
  return board;
}

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

function mapCompetitionLabel(slug?: string, abbreviation?: string): string {
  switch (slug) {
    case "esp.1":
      return "LAL";
    case "uefa.champions":
      return "UCL";
    case "esp.copa_del_rey":
      return "CDR";
    case "esp.super_cup":
      return "SUP";
    case "fifa.cwc":
      return "CWC";
    default:
      return (abbreviation || "FCB").slice(0, 3).toUpperCase();
  }
}

interface EspnCompetitor {
  homeAway?: string;
  score?: { value?: number; displayValue?: string };
  winner?: boolean;
  team?: { id?: string; shortDisplayName?: string; abbreviation?: string };
}

interface EspnEvent {
  id?: string;
  date?: string;
  league?: { slug?: string; abbreviation?: string };
  competitions?: {
    status?: {
      type?: {
        state?: string;
        completed?: boolean;
        shortDetail?: string;
      };
    };
    competitors?: EspnCompetitor[];
  }[];
}

interface EspnScheduleResponse {
  season?: { year?: number };
  events?: EspnEvent[];
}

interface ParsedBarcaMatch extends BarcaMatch {
  ts: number;
  isFriendly: boolean;
  isLive: boolean;
}

function parseEspnEvents(events: EspnEvent[]): ParsedBarcaMatch[] {
  const out: ParsedBarcaMatch[] = [];

  for (const e of events) {
    const comp = e.competitions?.[0];
    const statusType = comp?.status?.type;
    const isLive = statusType?.state === "in";
    const isCompleted = statusType?.completed === true;
    if (!isLive && !isCompleted) continue;

    const cs = comp?.competitors ?? [];
    if (cs.length < 2) continue;

    const home = cs.find((c) => c.homeAway === "home") ?? cs[0];
    const away = cs.find((c) => c.homeAway === "away") ?? cs[1];
    const hs = home.score?.displayValue ?? "0";
    const as = away.score?.displayValue ?? "0";
    const hn = Number(hs);
    const an = Number(as);
    const barcaIsHome = home.team?.id === "83" || home.team?.abbreviation === "BAR";
    const barca = barcaIsHome ? home : away;
    const opp = barcaIsHome ? away : home;

    let result: BarcaMatch["result"] = "D";
    if (isLive) {
      result = "LIVE";
    } else if (barca.winner === true) {
      result = "W";
    } else if (opp.winner === true) {
      result = "L";
    } else if (!Number.isNaN(hn) && !Number.isNaN(an) && hn !== an) {
      result = (barcaIsHome ? hn > an : an > hn) ? "W" : "L";
    }

    const slug = e.league?.slug;
    out.push({
      id: e.id ?? `${slug || "all"}-${e.date}`,
      ts: e.date ? new Date(e.date).getTime() : 0,
      dateLabel: isLive
        ? statusType?.shortDetail || "LIVE"
        : e.date
          ? formatShortDate(e.date)
          : "",
      competition: mapCompetitionLabel(slug, e.league?.abbreviation),
      fixture: `${home.team?.shortDisplayName ?? "Home"} vs ${away.team?.shortDisplayName ?? "Away"}`,
      score: `${hs}–${as}`,
      result,
      isFriendly: Boolean(slug && FRIENDLY_SLUGS.has(slug)),
      isLive,
    });
  }

  return out;
}

async function fetchBarcaMatchesWithStatus(): Promise<{
  matches: BarcaMatch[];
  isFallback: boolean;
}> {
  const baseUrl = "https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/83/schedule";

  try {
    const res = await fetchLive(baseUrl);
    if (!res.ok) {
      return { matches: FALLBACK_BARCA_MATCHES, isFallback: true };
    }

    const data = (await res.json()) as EspnScheduleResponse;
    const parsedMap = new Map<string, ParsedBarcaMatch>();
    for (const m of parseEspnEvents(Array.isArray(data.events) ? data.events : [])) {
      parsedMap.set(m.id, m);
    }

    let competitiveCount = Array.from(parsedMap.values()).filter((m) => !m.isFriendly).length;
    const seasonYear = data.season?.year;
    if (competitiveCount < 5 && typeof seasonYear === "number") {
      try {
        const prevRes = await fetchLive(`${baseUrl}?season=${seasonYear - 1}`);
        if (prevRes.ok) {
          const prevData = (await prevRes.json()) as EspnScheduleResponse;
          for (const m of parseEspnEvents(Array.isArray(prevData.events) ? prevData.events : [])) {
            if (!parsedMap.has(m.id)) parsedMap.set(m.id, m);
          }
          competitiveCount = Array.from(parsedMap.values()).filter((m) => !m.isFriendly).length;
        }
      } catch {
        // ignore previous-season fetch failure if current season already has data
      }
    }

    const allMatches = Array.from(parsedMap.values());
    const pool = competitiveCount >= 5 ? allMatches.filter((m) => !m.isFriendly) : allMatches;

    const sorted = pool
      .sort((a, b) => {
        if (a.isLive !== b.isLive) return a.isLive ? -1 : 1;
        return b.ts - a.ts;
      })
      .slice(0, 5)
      .map(({ ts: _ts, isFriendly: _f, isLive: _l, ...rest }) => rest);

    if (sorted.length > 0) {
      return { matches: sorted, isFallback: false };
    }
  } catch (err) {
    console.error("[live-feeds] barca fetch failed:", err);
  }

  return { matches: FALLBACK_BARCA_MATCHES, isFallback: true };
}

export async function getBarcaMatches(_ctx?: ExecutionContext): Promise<BarcaMatch[]> {
  const { matches } = await fetchBarcaMatchesWithStatus();
  return matches;
}

interface LichessUserResponse {
  username?: string;
  url?: string;
  perfs?: {
    bullet?: { rating?: number };
    blitz?: { rating?: number };
    rapid?: { rating?: number };
  };
}

interface LichessGameResponse {
  id: string;
  perf: string;
  winner?: "white" | "black";
  lastFen?: string;
  moves?: string;
  opening?: { name?: string };
  players?: {
    white?: { user?: { name?: string; id?: string } };
    black?: { user?: { name?: string; id?: string } };
  };
}

async function fetchLichessStatsWithStatus(): Promise<{
  stats: LichessStats;
  isFallback: boolean;
}> {
  try {
    const [userRes, gameRes] = await Promise.all([
      fetchLive("https://lichess.org/api/user/justinr9"),
      fetchLive(
        "https://lichess.org/api/games/user/justinr9?max=1&perfType=bullet,blitz,rapid,classical&opening=true&lastFen=true",
        { headers: { Accept: "application/x-ndjson" } }
      ),
    ]);

    if (!userRes.ok) {
      return { stats: FALLBACK_LICHESS, isFallback: true };
    }
    const u = (await userRes.json()) as LichessUserResponse;

    let latestGame = FALLBACK_LICHESS.latestGame;
    let gameFailed = !gameRes.ok;
    if (gameRes.ok) {
      const rawLine = (await gameRes.text()).trim().split("\n")[0];
      if (rawLine) {
        const g = JSON.parse(rawLine) as LichessGameResponse;
        const whiteId = g.players?.white?.user?.id?.toLowerCase();
        const playerColor: "white" | "black" = whiteId === "justinr9" ? "white" : "black";
        const opponent =
          playerColor === "white"
            ? g.players?.black?.user?.name || "Anonymous"
            : g.players?.white?.user?.name || "Anonymous";
        const outcome: "WON" | "LOST" | "DRAW" = !g.winner
          ? "DRAW"
          : g.winner === playerColor
            ? "WON"
            : "LOST";
        const movesList = g.moves ? g.moves.trim().split(/\s+/).filter(Boolean) : [];
        const squares = g.lastFen ? parseFenBoard(g.lastFen) : replayMovesBasic(movesList);

        latestGame = {
          id: g.id,
          perf: g.perf,
          opponent,
          opening: g.opening?.name || "Unlisted opening",
          outcome,
          movesCount: movesList.length,
          playerColor,
          squares,
        };
      } else {
        gameFailed = false;
      }
    }

    return {
      stats: {
        username: u.username || "justinr9",
        url: u.url || "https://lichess.org/@/justinr9",
        bullet: u.perfs?.bullet?.rating ?? FALLBACK_LICHESS.bullet,
        blitz: u.perfs?.blitz?.rating ?? FALLBACK_LICHESS.blitz,
        rapid: u.perfs?.rapid?.rating ?? FALLBACK_LICHESS.rapid,
        latestGame,
      },
      isFallback: gameFailed,
    };
  } catch (err) {
    console.error("[live-feeds] lichess fetch failed:", err);
    return { stats: FALLBACK_LICHESS, isFallback: true };
  }
}

export async function getLichessStats(_ctx?: ExecutionContext): Promise<LichessStats> {
  const { stats } = await fetchLichessStatsWithStatus();
  return stats;
}

export async function getLiveFeeds(): Promise<LiveFeedsPayload> {
  const [barcaRes, lichessRes] = await Promise.all([
    fetchBarcaMatchesWithStatus(),
    fetchLichessStatsWithStatus(),
  ]);

  return {
    barcaMatches: barcaRes.matches,
    lichess: lichessRes.stats,
    barcaIsFallback: barcaRes.isFallback,
    lichessIsFallback: lichessRes.isFallback,
    hasFallback: barcaRes.isFallback || lichessRes.isFallback,
    fetchedAt: new Date().toISOString(),
  };
}
