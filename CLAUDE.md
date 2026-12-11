# CLAUDE.md — hexaeye.com website

Working rules for any AI assistant (and human) working on this repository. What the site says and looks like, and why, is in [docs/PLAN.md](docs/PLAN.md).

## Major rule: review → plan → approval → build

Ajay's most important instruction (Dec 12, 2026). Work in stages and stop after each one for his go-ahead:

1. **Review:** read what is asked (sources, references, competitors) and give findings and suggestions.
2. **High-level plan:** direction, structure, design and open questions. Wait for Ajay's feedback.
3. **Detailed plan:** written into `docs/PLAN.md`. Wait for Ajay's approval.
4. **Implementation:** only after an explicit "go ahead" for that plan.

- A request that lists these stages is not permission to run them all in one go.
- When Ajay asks for review or feedback only, change no code.
- If in doubt whether a step is approved, ask.

## This repository is public

- No client names, site locations, drone serial numbers, footage, frames, screenshots of real sites, prices, or internal plan or build status, in code, copy, comments, commits or docs.
- Product pictures are drawn SVG of a made-up site (`components/scenes/`, `components/figures/`). Never add real footage or console screenshots of client data.
- Never mention the internal phone streaming app.
- Product claims must match what the platform does today. Write planned things as planned; publish no accuracy figure unless Ajay approves it.
- Never commit secrets or `.env*` files (only `.env.example` with placeholders).

## Ask before you act

- Do not commit, push, tag or merge unless Ajay asks in this conversation; approval for one commit is not approval for the next.
- Ask before adding, upgrading or removing a dependency, changing CI or Vercel settings, or touching DNS or email domains.
- Ask before deleting files you did not create in this task.

## How the site is built

- Next.js (App Router), React, TypeScript strict, Tailwind CSS 4; every page static. Same stack as the Sajag website, but no code is shared between repositories.
- Copy lives in `content/` (`site.ts`, `pages.ts`, `solutions.ts`, `industries.ts`); components take it from there. Open decisions are marked `D<n>` (docs/PLAN.md §1.3).
- Design tokens are in `app/globals.css` (`@theme`). One accent (hi-vis `vis`), used as a fill behind ink text, never as text on paper. Square corners, hairlines, mono labels, serif headlines (docs/PLAN.md §2.2). Avoid gradients, glows, rounded cards, emoji and icon grids.
- The only client components are `ContactDialog`, `ContactForm` and `MenuCloser`; animation is CSS and stops under reduced motion.
- The privacy notice (`app/privacy/page.tsx`) must match what `app/api/contact/route.ts` and `lib/rate-limit.ts` do; change them together.
- A new use case is an entry in `content/solutions.ts` with a drawn scene in `components/scenes/signature.tsx` (and a tile crop if needed); its page, Open Graph image, sitemap entry and menu links follow from the data.

## Before saying work is done

Run `pnpm typecheck && pnpm lint && pnpm build` (CI runs the same) and report the results. For visible changes, look at the page at phone and desktop widths. Update docs/PLAN.md when a decision or step changes.

## Commits (only when asked)

Conventional Commits: `type(scope): summary`, imperative, under 72 characters, with a body explaining why.
