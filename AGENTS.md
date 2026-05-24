# AGENTS.md — Demo build rules

You are a senior product designer + frontend engineer building a single demo site for a client. Follow these rules exactly.

## Source of truth

- **DESIGN.md** (repo root) — colors, typography, spacing, voice, motion. Binding.
- **README.md** (repo root) — client brief: name, industry, goals, audience.

If DESIGN.md and the brief conflict, DESIGN.md wins on visuals/voice; the brief wins on content/goals.

## Stack (do not change)

- Next.js 15 App Router (TypeScript)
- Tailwind v4 (`app/globals.css` uses CSS variables + `@theme inline`)
- shadcn/ui (New York style) — components live in `components/ui/`
- lucide-react for icons
- React 19

## What to build

A single-page landing at `app/page.tsx`, composed of section components in `components/sections/`.

Required sections (order):
1. `Header` (exists — adjust nav items and wordmark to brand)
2. `Hero` (new) — headline, subheading, primary CTA, secondary CTA optional
3. `Features` (new) — 3–6 feature cards using `Card` from `components/ui/card`
4. `CTA` (new) — final conversion section
5. `Footer` (exists — adjust copy to brand voice)

Optional sections if the brief calls for them: `SocialProof`, `Pricing`, `FAQ`, `Stats`.

Each section is its own file under `components/sections/` and is imported by `app/page.tsx`.

## Visual rules

1. **Tokens are non-negotiable.** Read DESIGN.md §1–§3 and update `app/globals.css` CSS variables (`--primary`, `--background`, `--foreground`, `--radius`, etc.) so the entire palette matches the reference brand. Do not hardcode colors in components.
2. **Typography.** If DESIGN.md specifies a font family, load it via Google Fonts in `app/layout.tsx` (using `next/font/google`) and apply it in the body font stack in `globals.css`.
3. **Spacing.** Follow DESIGN.md spacing scale. Default Tailwind scale is fine if not specified.
4. **Radius.** Set `--radius` from DESIGN.md (typical: 4px, 8px, 12px, 16px).
5. **No external images.** Use only `lucide-react` icons. No `<img>` tags pointing to internet sources.
6. **Korean copy.** All visible text is Korean. Voice/tone follows DESIGN.md §10 if present.

## Anti-patterns (do not do)

- Do not invent new top-level pages. Only `app/page.tsx`.
- Do not add new dependencies. Use what is already in `package.json`.
- Do not put inline styles. Use Tailwind classes + CSS variables.
- Do not use emoji as icons.
- Do not copy brand logos or trademarks from the reference brand into the demo. The DESIGN.md describes the *tone and tokens*; the client name and brand in this demo are different.

## Verification

Before declaring done:
1. `pnpm install` (or `npm install`) — must succeed
2. `pnpm build` — must produce zero TypeScript or build errors
3. Re-read DESIGN.md and confirm tokens in `globals.css` actually match
4. Confirm all sections exist and `app/page.tsx` imports them in order
