# AlgoVision

An interactive playground for watching algorithms think, step by step.

> **Status:** project setup only. No algorithms or visualizations are
> implemented yet — this repo is the scaffolded, production-ready
> foundation the real features get built on top of.

## Tech stack

- [Next.js 15](https://nextjs.org/) — App Router, React 19
- [TypeScript](https://www.typescriptlang.org/) — strict mode
- [Tailwind CSS v4](https://tailwindcss.com/) — CSS-first theme tokens
- [shadcn/ui](https://ui.shadcn.com/) — Radix-based primitives
- [Framer Motion](https://www.framer.com/motion/) — page + micro transitions
- [Zustand](https://zustand-demo.pmnd.rs/) — app-shell UI state
- [Lucide React](https://lucide.dev/) — icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server                  |
| `npm run build` | Production build                      |
| `npm run start` | Serve the production build            |
| `npm run lint`  | Run ESLint                            |

## Project structure

```
src/
  app/                  App Router routes, layout, global styles
  components/
    ui/                 shadcn/ui primitives (button, card, sheet, ...)
    layout/             Site header/footer
    theme/              Theme provider + toggle
    common/              Small shared building blocks (page transitions, ...)
  config/               Site metadata, nav config
  constants/            App-wide constants (storage keys, breakpoints, motion)
  hooks/                Shared React hooks
  lib/                  Utility functions (cn, debounce, clamp, ...)
  store/                Zustand stores
  types/                Shared TypeScript types
```

## Absolute imports

Import from `src/` using the `@/` alias, e.g. `import { cn } from "@/lib/utils"`.
Configured in `tsconfig.json` under `compilerOptions.paths`.

## Theming

Dark/light mode is powered by `next-themes` (`class` strategy, system-aware,
no flash on load) with the color tokens defined as CSS variables in
`src/app/globals.css` and mapped into Tailwind via `@theme inline`. Toggle it
from the sun/moon icon in the header.

## shadcn/ui components

`components.json` is configured so `npx shadcn@latest add <component>` will
work normally once you have network access to `ui.shadcn.com`. The primitives
already included (`button`, `card`, `separator`, `tooltip`, `dropdown-menu`,
`sheet`) were added by hand for this environment and follow the same
conventions, so future additions will drop in seamlessly.

## Fonts

The layout uses system font stacks (`--font-sans` / `--font-mono` in
`globals.css`) instead of `next/font/google`, since the build environment
this project was scaffolded in didn't have outbound access to Google Fonts.
Swap in `Geist`/`Geist Mono` via `next/font/google` in `src/app/layout.tsx`
any time once that's available to you — the CSS variable names already match.

## Notes

- No algorithm logic, visualizations, or routes beyond `/` exist yet by design.
- `mainNav` in `src/config/site.ts` has placeholder links (`/visualizer`,
  `/about`) marked `disabled` until those routes are built.
