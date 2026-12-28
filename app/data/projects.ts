export interface TokenSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface ProductCaseStudy {
  slug: string;
  status: string;
  year: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  liveUrl?: string;
  repoUrl?: string;
  repoNote?: string;
  desktopImage: string;
  imageFit?: "cover" | "contain";
  imageBg?: string;
  mobileImage?: string;
  mobileCaption?: string;
  extraImage?: string;
  extraCaption?: string;
  ogImage: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  palette: TokenSwatch[];
  typography: { role: string; face: string; note: string }[];
  problem: string;
  architecture: string[];
  decisions: { title: string; detail: string }[];
}

export interface LabSystemItem {
  id: string;
  kind: string;
  title: string;
  summary: string;
  stack: string[];
  href?: string;
  hrefLabel?: string;
  specs: { label: string; value: string }[];
  architecture: string[];
  outcomes: string[];
}

export const PRODUCTS: ProductCaseStudy[] = [
  {
    slug: "jfm",
    status: "Live",
    year: "2026",
    title: "JFM Campus Marketplace",
    shortTitle: "JFM",
    tagline: "Campus classifieds for Enugu students, built to load fast on 3G.",
    summary:
      "UNEC classifieds on React Router v7, Cloudflare Workers, R2 (~30 KB WebP thumbs), Neon Postgres, and Workers AI cover-photo search.",
    liveUrl: "https://jfm.ng",
    repoNote: "Private repository",
    desktopImage: "/work/jfm-desktop.webp",
    imageFit: "contain",
    imageBg: "#1F1814",
    extraImage: "/work/jfm-diorama.webp",
    extraCaption: "Launch artwork for campus trade around UNEC and UNTH Old Site.",
    ogImage: "/og/jfm.png",
    stack: [
      "React Router v7",
      "Cloudflare Workers",
      "Cloudflare R2",
      "Neon Postgres",
      "Drizzle ORM",
      "Workers AI",
      "Better Auth",
      "Turnstile",
    ],
    metrics: [
      { label: "Image pipeline", value: "~150 KB full / ~30 KB thumb" },
      { label: "Edge SWR cache", value: "s-maxage=60, swr=300" },
      { label: "Photos per listing", value: "Up to 10 direct to R2" },
      { label: "Palette", value: "Warm Bone, Espresso, Ochre" },
    ],
    palette: [
      { name: "Warm Bone", hex: "#F6F3EC", role: "Light page background" },
      { name: "Soft Ivory", hex: "#FFFDF9", role: "Cards and sheets" },
      { name: "Rich Espresso", hex: "#231B17", role: "Navigation and dark chrome" },
      { name: "Signal Ochre", hex: "#F59E0B", role: "Primary actions" },
    ],
    typography: [
      { role: "Display & prices", face: "Bricolage Grotesque", note: "Wordmark, headings, tabular NGN prices" },
      { role: "Body & UI", face: "Instrument Sans", note: "Listing titles and form fields" },
      { role: "Codes & counts", face: "JetBrains Mono", note: "Tabular counts and technical metadata" },
    ],
    problem:
      "Buying textbooks, clinical gear, gadgets, or lodges around UNEC meant scrolling through expiring 24-hour WhatsApp statuses across a dozen group chats. Sellers re-posted daily, and buyers had no search, no condition grading, and slow photo loads on campus 3G.",
    architecture: [
      "React Router v7 SSR deployed on Cloudflare Workers with Smart Placement and edge SWR caching so public browse feeds stay fast even when Neon scales to zero.",
      "Client-side WebP compression generates ~150 KB full photos and ~30 KB feed thumbnails before uploading directly to Cloudflare R2 with zero egress fees.",
      "Cloudflare Workers AI indexes cover photos (with a 12-hour cron backfill) alongside campus synonym dictionaries so misspellings and local slang still match.",
      "Masked WhatsApp and phone reveal gated by Cloudflare Turnstile and five Worker rate-limit namespaces (signup, login, writes, search, contact).",
    ],
    decisions: [
      {
        title: "Warm Bone and Ochre instead of classifieds green",
        detail:
          "Skipped default emerald classifieds templates for a Warm Bone, Espresso, and Ochre palette across light and dark modes, keeping red strictly for destructive actions.",
      },
      {
        title: "Automated UI checks before every deploy",
        detail:
          "Added scripts/check-ui.mjs to catch WCAG AA contrast regressions, invalid Tailwind v4 opacity syntax on custom tokens, unguarded res.json() calls, and missing image fallbacks before wrangler deploy runs.",
      },
      {
        title: "Condition grading built for student listings",
        detail:
          "Replaced vague 'used' labels with Brand New plus 1-to-5 star grading, optional original-price strikethroughs, and dedicated fields for lodges and services.",
      },
    ],
  },
  {
    slug: "medix",
    status: "Pre-launch",
    year: "2026",
    title: "Medix Frontiers & Press",
    shortTitle: "Medix Frontiers",
    tagline: "Public-health outreach archive and custom D1 editorial CMS for UNEC.",
    summary:
      "High-contrast editorial site (16.4:1 light ink), custom Cloudflare D1 + R2 CMS, and outreach archive for UNEC medical students and institutional sponsors.",
    desktopImage: "/work/medix-desktop.webp",
    mobileImage: "/work/medix-mobile.webp",
    mobileCaption: "Campus health outreach photography at UNEC.",
    extraImage: "/work/medix-forum.webp",
    extraCaption: "Outreach photography framed with fixed aspect ratios to prevent layout shift.",
    ogImage: "/og/medix.png",
    stack: [
      "React Router v7",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Drizzle ORM",
      "Cloudflare R2",
      "Tailwind CSS v4",
      "Radix / Vaul",
      "Zod",
    ],
    metrics: [
      { label: "Ink contrast", value: "16.4:1 (Light) / 14.9:1 (Dark)" },
      { label: "Edge cache", value: "Versioned public HTML cache" },
      { label: "CMS tabs", value: "Articles, Events, Execs, Press" },
      { label: "Mobile floor", value: "44px tap targets, 16px inputs" },
    ],
    palette: [
      { name: "Mineral Canvas", hex: "#F4F7F6", role: "Light reading background" },
      { name: "Pine Ink", hex: "#0D1B17", role: "Primary text" },
      { name: "Public Health Green", hex: "#0A6847", role: "Primary button" },
      { name: "Ribbon Crimson", hex: "#B51A2B", role: "HIV awareness accent" },
    ],
    typography: [
      { role: "Display & headings", face: "Radio Canada Big", note: "Tight -0.028em tracking for headlines" },
      { role: "Body & reading", face: "Public Sans", note: "16px reading measure capped at 65ch" },
      { role: "Counts & dates", face: "IBM Plex Mono", note: "Outreach totals, dates, and sponsor account details" },
    ],
    problem:
      "Medix Frontiers has run student-led public health outreaches at UNEC since 2005, yet sponsors, alumni, and incoming students had no central archive of past programs, magazines, executives, or Medix Press articles that loaded cleanly on a phone.",
    architecture: [
      "Zero-cost Cloudflare stack pairing D1 (SQLite via Drizzle) for articles, events, executives, magazines, community links, and inbox submissions with R2 for compressed outreach photography.",
      "Custom multi-tab /admin CMS with PBKDF2-backed session auth, editor vs super_admin roles, client-side image compression, and one-click cache-version bumping.",
      "Versioned edge HTML caching in workers/app.ts for anonymous visitors so sponsorship and press pages serve from Cloudflare's cache while admin edits show up immediately after save.",
    ],
    decisions: [
      {
        title: "Plain documentary layout over charity templates",
        detail:
          "Cut gradients, blurred card overlays, and filler statistics in favor of flat mineral surfaces, 6–8px corners, and actual outreach photographs.",
      },
      {
        title: "One-handed mobile ergonomics on 3G",
        detail:
          "Fixed aspect-ratio containers eliminate layout shift, Vaul bottom sheets keep actions within thumb reach, and hover rules sit behind @media (hover: hover) and (pointer: fine).",
      },
      {
        title: "Keeping the official crest colors intact",
        detail:
          "Kept the organization's shield green (#02923D) and crimson ribbon (#D2271A) inside the vector crest while desaturating dark-mode UI green (#2FA177) so text stays readable.",
      },
    ],
  },
  {
    slug: "solar-sizer",
    status: "Live",
    year: "2026",
    title: "The Iyidobi System Sizer",
    shortTitle: "System Sizer",
    tagline: "Nigerian solar load calculator with a printable PDF specification sheet.",
    summary:
      "Zero-database inverter, battery, and solar array sizing engine with progressive disclosure and a clean Ctrl+P engineering manifest.",
    liveUrl: "https://portfolio-solar-sizer.vercel.app/",
    repoUrl: "https://github.com/justin-r9/portfolio-solar-sizer",
    desktopImage: "/work/solar-desktop.webp",
    imageFit: "contain",
    imageBg: "#FAF9F5",
    mobileImage: "/work/solar-mobile.webp",
    ogImage: "/og/solar-sizer.png",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Zod", "Lucide React"],
    metrics: [
      { label: "Data stored", value: "0 DB / 0 localStorage" },
      { label: "Inverter model", value: "Continuous vs Surge / 2.0" },
      { label: "Solar recovery", value: "5.0 peak sun hours" },
      { label: "Print output", value: "Ghost Receipt PDF manifest" },
    ],
    palette: [
      { name: "Paper Ground", hex: "#FAF9F5", role: "Interactive surface" },
      { name: "Generator Ink", hex: "#141414", role: "Heavy borders and text" },
      { name: "High-Volt Yellow", hex: "#FFDE00", role: "Primary highlight" },
      { name: "Fault Red", hex: "#FF4D4D", role: "Overload and validation alerts" },
    ],
    typography: [
      { role: "Headings", face: "Grotesk Display", note: "Heavy panel-style command hierarchy" },
      { role: "Specs & manifest", face: "Monospace Tabular", note: "Load wattages, C-rates, and REF IDs" },
    ],
    problem:
      "Homeowners and small businesses buying solar setups in Nigeria often get vague quotes that undersize inverter surge capacity or pair mismatched battery banks.",
    architecture: [
      "Runs entirely in client memory with zero database writes and zero localStorage, so shared devices keep no household appliance profiles.",
      "Calculates dual-threshold inverter sizing (continuous load vs surge/2.0), battery capacity vs C-rate discharge amperage limits, and daily Wh solar recovery across 5.0 peak sun hours.",
      "Custom print stylesheet ('Ghost Receipt') strips the interactive UI on Ctrl+P and outputs a clean spec sheet with a unique REF ID and sizing breakdown.",
    ],
    decisions: [
      {
        title: "Progressive disclosure for non-engineers",
        detail:
          "Default bundles map common appliances to plain choices, while an advanced toggle exposes raw wattage, surge multipliers, and duty-cycle tuning.",
      },
      {
        title: "Generator-panel styling",
        detail:
          "Used High-Volt Yellow, crisp black borders, and monospaced figures so the calculator reads like electrical instrumentation instead of a lead-gen quiz.",
      },
    ],
  },
  {
    slug: "native-grill",
    status: "Live",
    year: "2026",
    title: "The Native Grill",
    shortTitle: "Native Grill",
    tagline: "Multi-page Nigerian restaurant site built static-first with Astro 5.",
    summary:
      "Dark dining theme for a Nigerian grill concept, shipping fast static HTML with Astro 5 and Tailwind CSS v4.",
    liveUrl: "https://portfolio-restaurant-sable.vercel.app/",
    repoUrl: "https://github.com/justin-r9/portfolio-restaurant",
    desktopImage: "/work/grill-desktop.webp",
    mobileImage: "/work/grill-mobile.webp",
    ogImage: "/og/native-grill.png",
    stack: ["Astro 5", "Tailwind CSS v4", "HTML / CSS", "Mobile-First Architecture"],
    metrics: [
      { label: "JS overhead", value: "Static-first Astro islands" },
      { label: "Theme", value: "Dark charcoal and crimson" },
      { label: "Pages", value: "Home, Menu, Story, Reserve" },
      { label: "Focus", value: "Mobile-first menu browsing" },
    ],
    palette: [
      { name: "Charcoal Smoke", hex: "#141210", role: "Dark page background" },
      { name: "Ember Crimson", hex: "#D63B30", role: "Primary menu CTA" },
      { name: "Parchment Cream", hex: "#F5F1EB", role: "Display text" },
      { name: "Ash Muted", hex: "#9E958C", role: "Descriptions and nav" },
    ],
    typography: [
      { role: "Serif headings", face: "High-Contrast Serif", note: "Restaurant wordmark and hero" },
      { role: "UI & menu", face: "Clean Sans", note: "Dish pricing and reservation form" },
    ],
    problem:
      "Local restaurant websites routinely default to heavy WordPress themes or bury their menus inside multi-megabyte PDFs that take forever to open on a phone.",
    architecture: [
      "Built on Astro 5 with Tailwind CSS v4 so every page ships as static HTML with minimal client JavaScript.",
      "Warm charcoal surfaces paired with restrained crimson calls to action keep menu prices and photography easy to scan.",
      "Mobile-first navigation and reservation links sized for quick thumb browsing.",
    ],
    decisions: [
      {
        title: "Fast menu scanning over scroll effects",
        detail:
          "Skipped heavy scroll-parallax libraries and relied on clear contrast, spacing, and direct links to the menu and reservation page.",
      },
    ],
  },
];

export const LAB_ITEMS: LabSystemItem[] = [
  {
    id: "amoled-dsc-forensics",
    kind: "Kernel & display forensics",
    title: "The 36°C Wallpaper Bug (AMOLED VESA DSC 1.1)",
    summary:
      "Perfetto fence traces, NT37701A kernel .ko ESD patching, and a 147/147 proof showing synthetic wallpaper film grain overloaded a replacement display's 3:1 hardware decompressor.",
    stack: ["Linux Kernel", "Perfetto", "MIPI DSI", "VESA DSC 1.1", "Android 15"],
    href: "/writing/amoled-dsc-forensics",
    hrefLabel: "Read postmortem",
    specs: [
      { label: "Target hardware", value: "Dimensity 9000 + NT37701A AMOLED" },
      { label: "Compression", value: "3:1 VESA DSC 1.1 (1080×2400)" },
      { label: "Warm match rate", value: "147 / 147 crashes on noisy wallpaper" },
      { label: "Verified fix", value: "0 brownouts up to 40°C @ 60 Hz" },
    ],
    architecture: [
      "Isolated display stalls from GPU/memory hangs using Perfetto (PrevGpuFrameMissed=0, smi hang:0) and kernel SYSTEM_LAST_KMSG logs.",
      "Disassembled the vendor driver to uncover esd_check_enable = 0 and patched fast ~100ms panel re-initialization alongside SurfaceFlinger fence timeout fixes.",
      "Ruled out brightness power droop (4.6% dim wallpaper crashed 44× vs 100% solid-white Chrome at 21.5× OLED current: 0 crashes) and hardware plane scaling (MTK_DRM_OPT_RPO=0).",
      "Measured 99.26% adjacent-pixel variance in the wallpaper PNG (66.88% >8 RGB step jumps); smoothing to 1.01% eliminated thermal brownouts completely.",
    ],
    outcomes: [
      "Mapped the exact 60 Hz (16.67 ms) vs 120 Hz (8.33 ms) DSC decoder frame-budget boundary.",
      "Restored uncapped Dimensity 9000 clocks, 100% factory 3,508 DBV brightness, and frosted SystemUI blurs with zero regressions.",
    ],
  },
  {
    id: "research-pipeline",
    kind: "Python & deterministic stats",
    title: "Research-to-Publication Engine",
    summary:
      "Python + agent pipeline that converts 70+ page academic theses into journal submission packages without letting LLMs perform arithmetic.",
    stack: ["Python", "scipy", "matplotlib", "python-docx", "PubMed API", "Crossref / OpenAlex"],
    specs: [
      { label: "Statistical core", value: "scipy Chi-square, Yamane, rates" },
      { label: "Citation waterfall", value: "PubMed → Crossref → OpenAlex → S2" },
      { label: "Figures export", value: "300 DPI PNG + vector SVG" },
      { label: "Verification gate", value: "Post-flight blinding & syntax linter" },
    ],
    architecture: [
      "ingest.py runs PDF/DOCX extraction and flags scanned pages or unparsed tables before any synthesis step begins.",
      "stats_audit.py recalculates totals, percentages, Yamane sample sizes, response rates, and Chi-square tests deterministically in scipy so models never do math.",
      "verify_citations.py queries a free 4-API verify-only waterfall (PubMed, Crossref Polite Pool, OpenAlex, Semantic Scholar) without inventing unrequested papers.",
      "build_docx.py constructs native APA Word tables and clean Unicode math, checked by lint_output.py to block blinding leaks, raw LaTeX, or empty placeholders.",
    ],
    outcomes: [
      "Outputs isolated Blinded Manuscript, Unblinded Manuscript, Title Page & Declarations, Cover Letter, and 300-DPI figures.",
      "Runs at $0 API cost with deterministic reproducibility checks at every phase.",
    ],
  },
  {
    id: "gpu-audio-pipeline",
    kind: "Serverless tooling",
    title: "Serverless GPU Audio Transcription Pipeline",
    summary:
      "Google Drive REST ingestion and concurrent RunPod serverless GPU Whisper job dispatcher with exponential retry backoff and Markdown post-processing.",
    stack: ["Python", "Google Drive REST v3", "RunPod Serverless", "urllib3 Retry", "Markdown"],
    specs: [
      { label: "Ingestion", value: "Drive REST v3 (.mp3/.m4a/.opus/.flac)" },
      { label: "Retry policy", value: "5 retries, 2× backoff on 429/5xx" },
      { label: "Execution", value: "Concurrent serverless GPU queue" },
      { label: "Privacy scope", value: "Architecture only, zero raw data" },
    ],
    architecture: [
      "Discovers queued audio files through Google Drive REST v3 with MIME/extension filtering and deduplicated dispatch payloads.",
      "Mounts an HTTPAdapter retry strategy (5 attempts, exponential backoff across 429/500/502/503/504) for flaky campus connections.",
      "Dispatches batches concurrently to serverless RunPod GPU endpoints, tracks active job_id state across workers, and pipes completed transcripts through deterministic formatting scripts.",
    ],
    outcomes: [
      "Zero idle GPU billing because containers spin up only when audio batches enter the queue.",
      "Cut out manual multi-hour transcription work while keeping all output files strictly local.",
    ],
  },
];

export function getProductBySlug(slug: string | undefined): ProductCaseStudy | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
