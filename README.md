# hexaeye.com

The public website for Hexaeye: safety analytics on drone and camera video. Plan and design: [docs/PLAN.md](docs/PLAN.md).

## Run

```sh
pnpm install
pnpm dev          # http://localhost:3006
pnpm typecheck && pnpm lint && pnpm build
```

Copy `.env.example` to `.env.local` to send contact-form emails locally (Resend key); without it the form answers "not available".

## Deploy

Vercel, project root = repository root. Environment variables as in `.env.example`. Domains: `hexaeye.com` (canonical), `www.hexaeye.com` redirects to it.
