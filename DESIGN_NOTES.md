# AlgoVision — setup phase notes

## Visual direction
Subject: an algorithm visualizer — the placeholder shell should already feel like
an instrument panel for watching computation happen, not a generic SaaS landing page.

- Palette: near-black graphite base (#0B0D10) / off-white paper (#FAFAF8) for light,
  with a single electric accent — signal blue (#3B82F6 as base, tuned via CSS vars)
  used the way an oscilloscope trace or a "visited node" highlight would be used.
  No terracotta, no acid green, no cream+serif combo (those are the generic AI defaults).
- Type: a monospace face (Geist Mono, already bundled by create-next-app) for anything
  that reads like "data" — labels, counters, code — paired with Geist Sans for body/UI
  copy. This mirrors how the eventual product will mix UI chrome with pseudocode/complexity
  annotations, so it's grounded in the real subject even at the setup stage.
- Layout signature: a thin animated "trace" rule in the header (a low-key nod to a
  progress/scan line) rather than a numbered-steps hero, since setup has no real sequence
  to expose yet.
- Motion: minimal — a fade/slide on route content, a smooth icon cross-fade on the
  theme toggle. Nothing ambient yet; that's for when real visualizations exist.

## Architecture decisions
- Next.js 15 (pinned, App Router) + React 19, TypeScript strict mode.
- Tailwind v4 (CSS-first config via `@theme`), which is what `create-next-app@latest`
  ships today. shadcn/ui's CLI targets ui.shadcn.com, which isn't reachable from this
  sandbox's network allowlist, so the shadcn primitives (button, card, dropdown-menu,
  tooltip, separator, sheet) were hand-written using the standard shadcn source pattern
  and wired to the same CSS variable theme so future `shadcn add` runs stay compatible.
- Theme: `next-themes` class-based dark mode, system-aware, no FOUC (blocking script).
- State: Zustand store scaffolded (`ui-store.ts`) for cross-cutting UI state (sidebar,
  theme-adjacent UI flags) — kept intentionally empty of algorithm logic per the brief.
- Absolute imports via `@/*` -> `src/*` (already default from create-next-app, verified).
