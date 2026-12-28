# Design System: Chinonye Iyidobi — Editorial Design Annual

## 1. Visual Theme & Atmosphere
An editorial monograph and engineering annual printed on cool archival cotton paper (`#F6F6F3`), paired with a purpose-built nocturnal press-room dark mode (`#0E1013`). Sharp `2px` broadsheet rules, calm `1px` index dividers, generous whitespace, and zero-database speed tuned for Nigerian 3G connections.

## 2. Color Palette & Roles (60–30–10)
### Light Mode — Cool Archival Broadsheet
- **Canvas (`--bg-canvas`):** `#F6F6F3`
- **Surface (`--bg-surface`):** `#FFFFFF`
- **Sunken (`--bg-sunken`):** `#EAEAE4`
- **Primary Ink (`--ink-primary`):** `#141619` (15.8:1 on canvas)
- **Secondary Ink (`--ink-secondary`):** `#464B53` (8.1:1 on canvas)
- **Tertiary Ink (`--ink-tertiary`):** `#636973` (5.1:1 WCAG AA on canvas)
- **Accent (`--accent`):** `#1D4ED8` (Archival Cobalt Ink Stamp, 6.3:1 on canvas)
- **Heavy Rule (`--rule-heavy`):** `#141619`
- **Hairline Border (`--border-hairline`):** `rgba(20, 22, 25, 0.13)`
- **Strong Border (`--border-strong`):** `rgba(20, 22, 25, 0.24)`

### Dark Mode — Nocturnal Press Room
- **Canvas (`--bg-canvas`):** `#0E1013`
- **Surface (`--bg-surface`):** `#15181D`
- **Sunken (`--bg-sunken`):** `#1D2128`
- **Primary Ink (`--ink-primary`):** `#ECEAE4` (14.9:1 on canvas)
- **Secondary Ink (`--ink-secondary`):** `#A5ABB6` (7.8:1 on canvas)
- **Tertiary Ink (`--ink-tertiary`):** `#848B98` (5.2:1 WCAG AA on canvas)
- **Accent (`--accent`):** `#60A5FA` (Desaturated press cobalt, 7.4:1 on canvas)
- **Heavy Rule (`--rule-heavy`):** `rgba(236, 234, 228, 0.80)`
- **Hairline Border (`--border-hairline`):** `rgba(236, 234, 228, 0.11)`
- **Strong Border (`--border-strong`):** `rgba(236, 234, 228, 0.22)`

### Contained Artifact Sub-Palettes
- **Culer Corner (Pedri #8):** Deep Camp Nou navy-to-garnet gradient (`#0D1936` → `#480E22`), top Blaugrana stripe (`#004D98` / `#A50044`), `#EDBB00` gold CTA with `#14110A` ink (10.4:1).
- **Project Case-Study Swatches:** Each `/work/:slug` renders only that product's own authentic `DESIGN.md` colors inside swatch chips.

## 3. Typography Rules
- **Display & Monograph Titles (`--font-serif`):** `Instrument Serif` (weight 400, line-height 0.98–1.08, tracking `-0.02em`, `text-wrap: balance`).
- **Body & UI Controls (`--font-sans`):** `Public Sans` (weights 400, 500, 600, base 16px, line-height 1.58, max measure 65ch, `text-wrap: pretty`).
- **Metadata, Specs & Traces (`--font-mono`):** `IBM Plex Mono` (weights 400, 500, 600, `tabular-nums`).

## 4. Interaction, Motion & Mobile-Native Rules
- Custom curves: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Controls use `.pressable:active { transform: scale(0.97); }`. Never use `transition: all`.
- All `:hover` rules sit inside `@media (hover: hover) and (pointer: fine)`.
- Native `@view-transition { navigation: auto; }` with shared `view-transition-name` on flagship plates; disabled under `prefers-reduced-motion: reduce`.
- Inputs enforce `16px` minimum on touch screens (`@media (pointer: coarse)`), buttons maintain `>= 40–44px` hit areas, and zero horizontal scroll at `360px`–`1920px`.
- Every photo wears a `1px` inset outline (`oklch(0 0 0 / 0.10)` light, `oklch(1 0 0 / 0.12)` dark).

## 5. Bans & Privacy Invariants
- Zero Sanity CMS, zero `placehold.co`, zero `4.95` (old 100L GPA), zero `whatsmeow` / `wa-workstation`, zero school lecture transcripts or private client datasets.
- Enforced automatically via `node scripts/check-ui.mjs`.
